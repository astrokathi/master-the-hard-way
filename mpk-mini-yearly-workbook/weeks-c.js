// Weeks 33 to 52: mixing, your voice.
window.WEEKS = window.WEEKS || [];
(function (W) {

W({ n: 33, t: "Levels: the static mix",
  goal: "You can get a track most of the way to finished with faders alone.",
  idea: "Mixing is making every part heard without any part fighting another. The first and biggest tool is the volume fader. A static mix has no effects and no automation, only levels. If it does not work with faders alone, no plugin will rescue it. Keep the master well below the top of the meter so you have room to work.",
  v: [
    { k: 'meter', title: 'A starting balance, peak level in dBFS', items: [['Kick', -10, 1], ['Snare', -12], ['Bass', -12], ['Lead', -14], ['Chords', -18], ['Hats', -20], ['Master', -6, 1]], cap: 'Start with the kick around −10 and build everything against it. The master should stay under −6. These are starting points, and your ears decide.' }
  ],
  ex: [
    ["Reset", "Open track 1. Remove every effect that is not part of a sound's character. Pull every fader to the bottom."],
    ["Build in order", "Bring up the kick to peak near −10 dBFS. Add bass until the two feel like one instrument. Then snare, lead, chords, hats, the rest."],
    ["Mix quietly", "Turn your headphones down to the level of a conversation. Rebalance. Whatever disappears at low volume is too quiet."],
    ["Three mixes, three days", "Do a fresh static mix of the same track on three different days without looking at the last one. Compare the fader positions."],
    ["Bring in a reference", "Import a reference track. Turn it down until it is as loud as your mix. Switch back and forth and compare only the balance."]
  ],
  make: "Static mixes of tracks 1 and 2.",
  teach: "Explain why you set levels before touching EQ or compression.",
  pass: "Your master never peaks above −6 dBFS, and the lead is still clear at whisper volume." });

W({ n: 34, t: "Panning and width",
  goal: "Each part has a place between left and right, and the mix still works in mono.",
  idea: "Panning moves a sound between the left and right speakers. It is the easiest way to stop two parts masking each other: put them in different places. The anchors of the track, kick, snare, bass and lead, stay in the centre where both speakers share the work. Low frequencies stay centred too. Width comes from what you place around them.",
  v: [
    { k: 'stereo', flat: true, title: 'A typical layout, seen from above', items: [['Lead', 0, .03, 1], ['Snare', 0, .31, 1], ['Bass', 0, .59, 1], ['Kick', 0, .87, 1], ['Chords L', -.8, .45], ['Chords R', .8, .45], ['Hats', .32, .2], ['Perc', -.36, .74], ['Pluck', .5, .8]], cap: 'Four red parts share the centre. Everything else spreads out to leave them room.' }
  ],
  ex: [
    ["Three positions only", "Pan every part hard left, centre or hard right. Nothing in between. It sounds extreme, and it teaches you fast what needs the centre."],
    ["Now refine", "Bring parts in from the edges by ear until the picture feels balanced. Close your eyes and point at each part."],
    ["Real width", "Record your chord part twice, two separate performances. Pan one left and one right. Compare with one take and a widening plugin."],
    ["Mono check", "Switch the master to mono. What got quieter or vanished? Fix it at the source."],
    ["Lows in the middle", "Check that nothing below about 120 Hz is panned away from the centre."]
  ],
  make: "Static mixes with panning for tracks 3 and 4.",
  teach: "Explain why the kick and bass stay in the centre.",
  pass: "Tracks 3 and 4 sound balanced in stereo and lose nothing important in mono." });

W({ n: 35, t: "EQ, part 1: learn the spectrum",
  goal: "You can hear a boost and say roughly where it is.",
  idea: "An equaliser turns chosen frequencies up or down. Before you can use one well you need a map of the range in your ears. Human hearing runs from about 20 Hz to 20,000 Hz, and engineers name the zones along the way. Each has a sound you can learn: the weight of the sub, the mud of the low mids, the bite of the presence range.",
  v: [
    { k: 'eq', zones: true, title: 'The six zones, with one narrow boost to sweep', bands: [{ f: 1000, g: 11, q: 3, t: 'bell', n: 'sweep this' }], cap: 'Frequency in hertz along the bottom, on the scale your ears use. Slide the boost slowly from left to right and listen to what each zone adds.' }
  ],
  ex: [
    ["Sweep a full mix", "Put an EQ on a finished track you know well. Make one narrow boost of 10 dB and slide it slowly across the range. Stop in each zone and describe it."],
    ["Your own words", "Write one word of your own for each zone. 'Boxy', 'honky', 'fizzy', whatever you hear. These become your vocabulary."],
    ["Six-way guessing game", "Make six copies of a loop, each with a boost in one zone. Shuffle and guess. Ten minutes a day."],
    ["Find the fundamentals", "With an analyser, find the strongest frequency of your kick, your snare and the lowest bass note in a track."],
    ["High-pass everything else", "On every part except kick and bass, raise a high-pass filter until the part sounds thin, then back off a little."]
  ],
  make: "Tracks 1 and 2 again, now with high-pass filters where they help.",
  teach: "Describe the six zones to someone using only sounds they know.",
  pass: "7 out of 10 on the six-way guessing game." });

W({ n: 36, t: "EQ, part 2: cut to make room",
  goal: "You fix clashes by cutting, and you can prove each move helped.",
  idea: "Two parts that are strong in the same zone hide each other. That is masking. The fix is to decide who owns the zone and cut a little from the other. Cuts are safer than boosts: they make room without making the mix louder and harsher. Always judge an EQ move with the whole track playing, never with the part on its own.",
  v: [
    { k: 'eq', title: 'EQ on the chords', bands: [{ f: 110, t: 'hp', n: 'high-pass' }, { f: 320, g: -5, q: 1.1, t: 'bell', n: 'mud' }, { f: 3000, g: -3, q: 1.4, t: 'bell', n: 'room for the lead' }], cap: 'Three cuts, no boosts. The chords sound thinner alone and better in the track.' },
    { k: 'ranges', title: 'Kick and bass take one home each', rows: [['Kick', 45, 75, 1], ['Bass', 80, 220]], cap: 'One way to split the low end. Swapping them also works. Sharing does not.' }
  ],
  ex: [
    ["Kick against bass", "Decide which owns the very bottom. Cut 3 dB from the other in that spot. Listen to the pair, then the full track."],
    ["Clear the mud", "Find the build-up between 200 and 400 Hz across your chords and pads. Cut 2 to 4 dB with a wide shape."],
    ["Make room for the lead", "Find where the lead speaks, often between 2 and 4 kHz. Cut the chords slightly there."],
    ["Bypass test", "For every EQ, match the volume and switch it off and on. If you cannot hear an improvement, delete it."],
    ["In context", "Make every decision with everything playing. Solo only to find a problem, never to judge the fix."]
  ],
  make: "EQ passes on tracks 1 to 4.",
  teach: "Explain masking with two parts from your own track.",
  pass: "Every EQ left on tracks 1 to 4 survived a bypass test." });

W({ n: 37, t: "Compression, part 1: what it does",
  goal: "You can hear attack and release, and you know when to leave the compressor off.",
  idea: "A compressor turns the volume down whenever a sound gets louder than a level you set, the threshold. The ratio sets how much. Attack is how quickly it reacts, so a slow attack lets the first hit through. Release is how quickly it lets go. The result is a smaller gap between loud and quiet. You already control dynamics with your hands, so many of your parts will need little.",
  v: [
    { k: 'comp', title: 'Level in, level out', items: [{ name: 'Gentle', th: -18, ratio: 2 }, { name: 'Firm', th: -24, ratio: 8 }], cap: 'Below the red line nothing changes. Above it, the output rises more slowly than the input. A higher ratio flattens it more.' },
    { k: 'grid', title: 'What happens to the hits', rows: [['Before', '9.3.8.2.9.4.7.3.'], ['After', '7.4.7.3.7.5.6.4.']], cap: 'Loud hits come down, then make-up gain lifts everything. The gap between loud and quiet shrinks.' }
  ],
  ex: [
    ["Overdo it first", "On a drum loop, set ratio 10:1 and a low threshold. Now you can hear it working. Learn the controls here, then back off."],
    ["Sweep attack", "Move attack from fastest to about 30 ms. Listen to the front of each hit come back."],
    ["Sweep release", "Move release from fast to slow. Find where the compressor breathes in time with the beat."],
    ["Match and compare", "Aim for 3 to 6 dB of reduction on the meter. Use make-up gain so on and off are equally loud. Then decide which is better."],
    ["Bass", "Compress your bass so every note sits at a similar level. Then ask whether your playing already did that."]
  ],
  make: "Compression on tracks 5 and 6, only where it passes the bypass test.",
  teach: "Explain threshold and ratio using the diagram, then attack and release using a snare.",
  pass: "With your eyes closed, you can tell a fast attack from a slow one on a drum loop." });

W({ n: 38, t: "Compression, part 2: glue, sidechain, parallel",
  goal: "Your kick and bass share the low end, and your drums sound like one kit.",
  idea: "Three uses go beyond evening out one part. Sidechain compression turns the bass down for a moment each time the kick hits, so both can be loud. Bus compression runs all the drums through one gentle compressor, which makes them move together. Parallel compression blends a crushed copy under the clean one for weight without losing punch.",
  v: [
    { k: 'grid', title: 'Sidechain: the bass ducks under each kick', count: '4', rows: [['Kick', 'X...X...X...X...'], ['Bass level', '2579257925792579']], cap: 'The bass drops when the kick lands and recovers before the next one.' },
    { k: 'chain', title: 'A drum bus', steps: ['Kick, snare, hats, perc', ['Drum group', 'one gentle compressor'], 'Master'] }
  ],
  ex: [
    ["Sidechain", "Compressor on the bass, triggered by the kick. Aim for 3 to 5 dB of dip. Set the release so the bass is back before the next kick."],
    ["Drum bus", "Send all drums to one group. Ratio 2:1, slow attack, 1 to 2 dB of reduction. Switch it on and off at matched volume."],
    ["Parallel", "Copy the drum group. Compress the copy very hard. Bring it up underneath until you just miss it when muted."],
    ["Too much", "Push each of the three until it sounds wrong. Knowing where wrong starts tells you where to stop."],
    ["Apply", "Use the ones that help on tracks 5 and 6. Leave out the ones that do not."]
  ],
  make: "Finished level, pan, EQ and compression on tracks 5 and 6.",
  teach: "Explain sidechain compression using the grid above.",
  pass: "With sidechain on, kick and bass are both clear at low volume on tracks 5 and 6." });

W({ n: 39, t: "Space: reverb and delay",
  goal: "Your mix has a front and a back.",
  idea: "Reverb and delay add the sense of a room. More reverb pushes a sound away from the listener, and less keeps it close. That gives you a third dimension to place parts in. Put each effect on its own channel and send parts to it by an amount, so everything shares the same room. Keep kick and bass nearly dry.",
  v: [
    { k: 'stereo', title: 'Left to right, and front to back', items: [['Lead', 0, .02, 1], ['Kick', 0, .3, 1], ['Bass', 0, .58, 1], ['Hats', -.32, .3], ['Pluck', .38, .34], ['Chords', -.62, .62], ['Chords', .62, .62], ['Pad', 0, .96], ['FX', .74, .92]], cap: 'Dry and loud sits at the front. More reverb and less high end moves a part back.' },
    { k: 'chain', title: 'How a send works', steps: [['Track', 'stays dry'], ['Send knob', 'how much goes to the room'], ['Reverb channel', '100% wet'], 'Master'] }
  ],
  ex: [
    ["Three sends", "Set up a short room under one second, a long hall or plate of two to three seconds, and a delay at an eighth or dotted eighth."],
    ["Place by depth", "Send the pad far back, the chords halfway, the lead only a little. Keep kick and bass dry."],
    ["Pre-delay", "Add 20 to 60 ms of pre-delay to the reverb. Hear the lead step forward again while keeping its tail."],
    ["EQ the reverb", "On the reverb channel, cut below 300 Hz and above 8 kHz. The mix clears up."],
    ["Delay throws", "Put the delay send on a knob. Turn it up only on the last note of a phrase, live, and record it."]
  ],
  make: "Full mixes of tracks 7 and 8.",
  teach: "Explain how reverb changes how far away a sound seems.",
  pass: "Mute the reverb channels and you miss them. Unmute them and you do not notice reverb as an effect." });

W({ n: 40, t: "References and translation",
  goal: "Your mix sounds right on speakers you did not mix on.",
  idea: "Your headphones colour what you hear, and after an hour your ears adjust to anything. Two habits correct for this. Compare against a finished track you trust, at the same loudness, every ten minutes. And check your mix on several ordinary playback systems. A mix that works on all of them is said to translate.",
  v: [
    { k: 'meter', title: 'Match the loudness before you compare', items: [['Reference', -8], ['Turned down', -15, 1], ['Your mix', -15, 1]], cap: 'A finished track is much louder than your mix. Louder always sounds better, so turn the reference down until the two feel equal.' },
    { k: 'chain', title: 'The translation run', steps: [['Headphones', 'detail'], ['Phone speaker', 'is the lead clear?'], ['Earbuds', 'what most people use'], ['Car', 'is the bass right?'], ['Laptop', 'does the kick survive?']] }
  ],
  ex: [
    ["One thing at a time", "Switch to the reference and compare only the low end. Then only the lead level. Then brightness. Then width."],
    ["Overall tilt", "Put an analyser on both. Compare the general slope from lows to highs, not the details."],
    ["Translation run", "Export. Listen on the five systems above. Write notes with times."],
    ["Two-system rule", "Fix only what you heard on at least two systems. One system's complaint is probably that system."],
    ["Protect your ears", "Ten minutes of silence every 45. Mix quietly. Cap any mix at three hours and come back tomorrow."]
  ],
  make: "Revised mixes of your two best tracks after a translation run.",
  teach: "Explain why you level-match a reference before comparing.",
  pass: "Your best track gets through the translation run with nothing embarrassing on any system." });

W({ n: 41, t: "The master bus and loudness",
  goal: "You can bring a finished mix up to a sensible level without damaging it.",
  idea: "The last step raises the overall level and stops the peaks from clipping. A limiter does both: a compressor with a very high ratio that nothing gets past. Push it too hard and the kick loses its punch. Streaming services turn loud tracks down to a common level, widely quoted as around −14 LUFS, so a crushed master gains you nothing. Check each service's current number before a release.",
  v: [
    { k: 'comp', title: 'A limiter is a wall', items: [{ name: 'Limiter', th: -6, ratio: 20 }], cap: 'Anything above the threshold is held at the threshold.' },
    { k: 'meter', title: 'Before and after, peak level', items: [['Mix', -6], ['Mastered', -1, 1]], cap: 'Leave the mix peaking near −6. Set the limiter ceiling at −1 and bring the level up into it.' }
  ],
  ex: [
    ["Headroom", "Check that your mix peaks around −6 dBFS with nothing on the master."],
    ["Limiter", "Ceiling at −1 dB. Raise the input until the loudest section shows 2 to 3 dB of reduction. Listen to the kick. Back off if it softens."],
    ["Measure", "With a loudness meter, read the integrated LUFS of your reference and of your track."],
    ["Fair comparison", "Match the level of the mastered and unmastered versions. Is the mastered one actually better, or only louder?"],
    ["Export properly", "A 24-bit WAV at your project's sample rate for the archive, plus a compressed file for sharing. Listen the next morning."]
  ],
  make: "A mastered export of your best track.",
  teach: "Explain why making a track as loud as possible no longer helps it.",
  pass: "A master with its kick intact, peaking below −1 dB." });

W({ n: 42, t: "Remix all eight",
  goal: "You pass the mixing exit test.",
  idea: "You mixed these eight tracks while you were learning each tool. Now you mix them again knowing all of the tools, in a fixed order, against a clock. Putting the old mix next to the new one is the clearest measure of the last ten weeks.",
  v: [
    { k: 'chain', title: 'Your mixing order', steps: ['Levels', 'Panning', 'EQ cuts', 'Compression', 'Reverb and delay', 'Reference check', 'Limiter'] },
    { k: 'road', at: 42, title: 'Where you are', cap: 'Blue is behind you. Ten weeks remain, and they are all your own music.' }
  ],
  ex: [
    ["Two a day", "Remix two tracks a day for four days. 90 minutes each, starting from faders down."],
    ["Follow the order", "Work through the chain above without skipping ahead. Most problems get solved in the first three steps."],
    ["Old against new", "Level-match the old export and the new one. Write three differences for each track."],
    ["Translation run", "Take your best remix through all five playback systems."],
    ["Write your checklist", "One page: your own mixing order, with the settings you keep reaching for."]
  ],
  make: "Eight new mixes, exported next to the old ones.",
  teach: "Your one-page mixing checklist is the teach-back. Write it so that you in week 33 could have followed it.",
  pass: "Phase 5 exit test. A mix that holds up on headphones, a phone speaker and a car, checked against a reference." });

W({ n: 43, t: "Audit a year of your own music",
  goal: "You can describe what your music sounds like, with evidence.",
  idea: "Style is the set of choices you keep making without deciding to. You now have about forty exports, which is enough to see the pattern. This week you write nothing new. You listen to everything in order, take notes like a critic, and find out what you are already drawn to.",
  v: [
    { k: 'road', at: 43, title: 'Listen back through all of it' },
    { k: 'chain', title: 'From listening to a direction', steps: [['Listen', 'every export, in order'], ['Tally', 'tempos, keys, sounds, moods'], ['Find', 'three moments that are you'], ['Name', 'five sentences of style']] }
  ],
  ex: [
    ["Listen in order", "Play every export from week 1 on. Note the tempo, key and mood of each, and one thing you like."],
    ["Tally", "Count what repeats. Which tempos? Major or minor? Which sounds keep returning? Which rhythms?"],
    ["Three moments", "Mark three passages, with times, that sound most like you. Say exactly what is happening in each."],
    ["Three weaknesses", "Name three things that keep letting your tracks down. For each, find the page in this book that trains it and schedule it."],
    ["Ten tracks you wish were yours", "List them. For each, say what you envy in production terms: the swing of the hats, the bass tone, the space."]
  ],
  make: "A five-sentence description of your style, written down.",
  teach: "Read your style description to someone, then play them a track. Ask whether the two match.",
  pass: "A tally sheet, three marked moments, three scheduled drills and a written style description." });

W({ n: 44, t: "Study one influence, note for note",
  goal: "You have taken one great track fully apart and kept five techniques from it.",
  idea: "Every producer you admire learned by copying. Recreating 16 bars of a track you love, by ear, with sounds you build, teaches more than any course about it. The copy is a study and stays private. What you keep are the techniques, which you then use in music that is yours.",
  v: [
    { k: 'chain', title: 'One track, taken apart', steps: [['Drums', 'by ear, played in'], ['Bass', 'by ear'], ['Chords', 'find them on the keys'], ['Sounds', 'rebuilt from INIT'], ['Compare', 'yours against theirs'], ['Extract', 'five techniques']] }
  ],
  ex: [
    ["Drums", "Transcribe 16 bars of the drums by ear. Play them in. Get the velocities and the swing right."],
    ["Bass and chords", "Find the bass line, then the chords, on the keys. Use what you know about keys and inversions to work faster."],
    ["Sounds", "Rebuild the main sounds from INIT. Get close, not perfect."],
    ["Side by side", "Line your version up against the original. List what theirs has that yours lacks."],
    ["Use two techniques", "Write a new 16 bars at a different tempo and key, using two of the five techniques and none of their notes."]
  ],
  make: "A private 16-bar recreation, and a new 16-bar sketch built on two borrowed techniques.",
  teach: "Explain the five techniques you extracted, each in one sentence.",
  pass: "Your new sketch uses the techniques, and nobody would mistake it for the original." });

W({ n: 45, t: "Break the rules on purpose",
  goal: "You can use the shortcuts as tools, because you no longer need them.",
  idea: "For ten months the arpeggiator, note repeat, quantize and presets were off limits. You can now do by hand everything they do, which is exactly when they become useful. A machine can play things you cannot: perfectly even rolls, patterns faster than fingers. The rule from here is simple. Each shortcut needs a reason you can write in your log.",
  v: [
    { k: 'grid', title: 'Note repeat: a hat roll into the next bar', count: '16', rows: [['Hat', '7.7.7.7.7.7.3579']], cap: 'Hold the pad with note repeat on for the last beat, pressing harder as you go.' },
    { k: 'roll', title: 'Arpeggiator: hold C–E–G–C, get this', steps: 16, notes: [0, 1, 2, 3].flatMap(b => [[12, b * 4, 1, 1], [16, b * 4 + 1, 1], [19, b * 4 + 2, 1], [24, b * 4 + 3, 1]]), cap: 'Four held notes become sixteen. Try the other directions and rates.' }
  ],
  ex: [
    ["Arpeggiator", "Hold a chord with the arp on. Try up, down and random at several rates. Then play the same pattern by hand. What does each version have that the other lacks?"],
    ["Note repeat", "Use it for hat rolls and snare builds. Combine it with your own hand-played beat in the same bar."],
    ["Quantize by degrees", "Take one of your takes. Make copies quantized at 0, 50 and 100 percent. Shuffle and pick the best by ear."],
    ["Take presets apart", "Open five presets. Describe each as oscillator, filter, envelope and modulation. Change three things and save it as yours."],
    ["Write the reason", "For every shortcut you use this week, write one line in your log saying why it was the better choice."]
  ],
  make: "One sketch that uses the arpeggiator, note repeat and light quantize, with a written reason for each.",
  teach: "Explain why learning it by hand first changed how you use the arpeggiator.",
  pass: "A sketch where machine and hand-played parts sit together, and you can defend each choice." });

W({ n: 46, t: "Eight sketches, pick four",
  goal: "You know which four tracks your EP is made of.",
  idea: "Good records come from choosing among many ideas, so you write more than you need, quickly. An EP also needs to sound like one release. The simplest way to get there is a shared palette: one drum kit and three patches that appear in every track, a tempo range, and keys that sit well together.",
  v: [
    { k: 'arr', nobars: true, title: 'Plan the EP as one shape', sec: [['Track 1', 4], ['Track 2', 4], ['Track 3', 4], ['Track 4', 4]], energy: [6, 9, 3, 8], cap: 'An opener that invites, a peak, a breath, and a strong finish. One of many shapes that work.' },
    { k: 'chain', title: 'This week', steps: [['Palette', 'one kit, three patches'], ['8 sketches', '45 minutes each'], ['Blind ranking', 'next day'], ['Pick 4', 'that belong together']] }
  ],
  ex: [
    ["Build the palette", "From INIT and your own samples, make one drum kit and three patches for the EP. Save a project template with them loaded."],
    ["Two sketches a day", "For four days, write two one-minute sketches a day. 45 minutes each, then stop, finished or not."],
    ["Blind ranking", "On day five, listen to all eight without looking at the screen. Rank them."],
    ["Pick the four", "Choose four that belong on the same record. That may not be the top four."],
    ["Order and names", "Put them in order and draw the EP's energy curve. Give the EP and each track a working title."]
  ],
  make: "Eight sketches, four chosen, an order and a title.",
  teach: "Explain why you left out your fifth-best sketch.",
  pass: "Four sketches selected, sharing a palette, with an order you can justify." });

W({ n: 47, t: "Arrange tracks 1 and 2",
  goal: "Two of the four EP tracks are fully arranged.",
  idea: "This is week 32 twice, with better material. Three days per track. Use the method you already trust: peak first, copy and carve, energy curve, transitions, performed automation, intro and ending. Do not mix yet. The only question this week is whether each track holds attention from start to finish.",
  v: [
    { k: 'chain', title: 'Three days per track', steps: [['Day 1', 'peak loop, copy out, carve'], ['Day 2', 'energy, contrast, transitions'], ['Day 3', 'automation, intro, ending, export']] },
    { k: 'arr', title: 'Check each track against its curve', sec: [['Intro', 8], ['Verse', 16], ['Build', 8], ['Peak', 16], ['Break', 8], ['Peak', 16], ['End', 8]], energy: [2, 4, 6, 9, 3, 10, 2] }
  ],
  ex: [
    ["Track 1, three days", "Follow the three-day plan above. Export a rough version at the end of day three."],
    ["Track 2, three days", "Same again. Start it differently from track 1 so the EP does not repeat itself."],
    ["Eight-bar rule", "On each track, check every 8 bars for a change. Mark and fix the flat spots."],
    ["Walk test", "Listen to both roughs away from the screen. Note the exact times your attention drifts."],
    ["Fix the list", "Fix only what is on the walk-test list."]
  ],
  make: "Rough exports of EP tracks 1 and 2, fully arranged.",
  teach: "Explain the difference between the two tracks' structures and why you chose it.",
  pass: "Two arranged tracks that you can listen to straight through without wanting to skip." });

W({ n: 48, t: "Arrange tracks 3 and 4",
  goal: "All four tracks are arranged, and they sound like one record.",
  idea: "Same method for the last two tracks, plus a check across the whole EP. The tracks should share enough to belong together and differ enough to be worth hearing in a row. Keys that are neighbours on the circle of fifths flow into each other easily. Tempo and energy are your main tools for contrast.",
  v: [
    { k: 'circle', title: 'Keys that sit well next to each other', root: ['C'], on: ['G', 'F'], cap: 'Any key, its two neighbours, and the minor keys inside them share almost all their notes. Moving between them sounds natural.' }
  ],
  ex: [
    ["Track 3, three days", "Follow the three-day plan from last week."],
    ["Track 4, three days", "Same again. This is the closer, so decide how you want the EP to end before you start."],
    ["Listen to all four in order", "Note the key and tempo of each. Does anything jar between tracks?"],
    ["Shared and different", "Write what the four have in common and what sets each apart. If two are too alike, change the tempo or the density of one."],
    ["The joins", "Listen to only the last 20 seconds of each track into the first 20 of the next. Adjust endings and intros so the handovers work."]
  ],
  make: "Rough exports of all four EP tracks, in order.",
  teach: "Play someone the four joins between tracks and explain what you changed.",
  pass: "The EP plays from start to finish as one listen." });

W({ n: 49, t: "Feedback",
  goal: "You have changed the EP because of what other people heard, without losing what makes it yours.",
  idea: "After weeks with the same tracks you cannot hear them fresh. Other people can. Useful feedback comes from specific questions and from not defending yourself. One person's comment is taste. The same comment from two people is information. You are looking for where attention drops, not for approval.",
  v: [
    { k: 'chain', title: 'A feedback round', steps: [['Send', 'to three listeners'], ['Ask', 'where did you drift?'], ['Listen', 'do not explain'], ['Tally', 'what did two notice?'], ['Fix', 'only those'], ['Lock', 'no more changes']] }
  ],
  ex: [
    ["Three listeners", "Choose one person who makes music, one who only listens, and one stranger from an online community for your style."],
    ["Ask real questions", "Where did your attention drift, and at what time? Which track would you play again? What would you remove?"],
    ["Say thank you, nothing else", "Do not explain what you meant. If they did not hear it, it is not there yet."],
    ["Tally", "List every comment. Mark the ones that two or more people made."],
    ["Fix and lock", "Fix the marked ones. Then lock the arrangements. From here on, nothing gets added."]
  ],
  make: "Revised, locked arrangements of all four tracks.",
  teach: "Explain one piece of feedback you disagreed with at first and then acted on.",
  pass: "Three sets of feedback collected, the shared points fixed, the arrangements locked." });

W({ n: 50, t: "Mix the EP",
  goal: "Four mixes that sound like they came from the same room.",
  idea: "Use your week 42 checklist four times. What is new is consistency. The kick, the bass and the lead should sit at similar levels from track to track, and the overall brightness should match, so a listener never reaches for the volume. One reference track for the whole EP keeps you honest.",
  v: [
    { k: 'chain', title: 'Your order, four times', steps: ['Levels', 'Panning', 'EQ cuts', 'Compression', 'Reverb and delay', 'Reference check'] },
    { k: 'meter', title: 'Loudness of the four mixes, in LUFS', items: [['Track 1', -15], ['Track 2', -14, 1], ['Track 3', -16], ['Track 4', -14]], cap: 'An example. Aim to have the four within a couple of units of each other, with the quiet track quiet on purpose.' }
  ],
  ex: [
    ["One mix a day", "Four days, one track each, from faders down, 90 minutes on the clock."],
    ["Same reference", "Compare every track against the same reference, level-matched."],
    ["Across the EP", "On day five, jump between the four mixes. Compare kick level, bass level, lead level and brightness."],
    ["Translation run", "Take the whole EP through your five playback systems. Apply the two-system rule."],
    ["Final fixes", "Fix the list. Export the four final mixes peaking near −6 dBFS."]
  ],
  make: "Four final mixes.",
  teach: "Explain what you did to make four separate mixes sound like one record.",
  pass: "You can play the four mixes in a row without touching the volume." });

W({ n: 51, t: "Master, sequence, package",
  goal: "The EP is ready to upload.",
  idea: "Finishing a release is a list of small, dull jobs, and skipping any of them delays you. Master the four tracks to a matching level. Set the gaps between them. Make a square cover. Fill in the names and credits. Choose where it will live. Requirements differ between services and change over time, so read the current ones for the service you pick.",
  v: [
    { k: 'chain', title: 'From mixes to a release', steps: [['Master', 'limiter, matched loudness'], ['Sequence', 'order and gaps'], ['Export', 'WAV files, named and numbered'], ['Artwork', 'one square image'], ['Details', 'titles, credits, date'], ['Upload', 'your chosen service']] },
    { k: 'comp', title: 'The same limiter setting as week 41', items: [{ name: 'Limiter', th: -6, ratio: 20 }] }
  ],
  ex: [
    ["Master all four", "Use your week 41 method on each. Then match them by ear so none jumps out."],
    ["Sequence", "Put them in order in one project. Set the silence between tracks by feel. Listen through twice."],
    ["Export and name", "Export WAV files. Name them with track number, title and your artist name."],
    ["Artwork and details", "Make one square cover image. Write down titles, credits and a release date. Check the size and format your service asks for."],
    ["Choose a home", "Pick where to release: a distributor that sends music to streaming services, or a direct platform. Upload and schedule."]
  ],
  make: "A folder with four mastered WAV files, a cover image and a text file of details. Uploaded and scheduled.",
  teach: "Explain to a future you, in a checklist, how to release music.",
  pass: "The EP is uploaded with a release date." });

W({ n: 52, t: "Release, and the next 52",
  goal: "Your music is public, and you know what you are learning next.",
  idea: "A year ago you could not name the keys. Today you release a record on which every note was played by you and every sound was built or recorded by you. Put it out, tell people, and then do the thing most people skip: listen to where you started, write down what worked, and choose the next hard thing.",
  v: [
    { k: 'road', at: 52, title: 'All of it', cap: 'Fifty-one pages behind you. This is the last one.' },
    { k: 'chain', title: 'Choose one for next year', steps: ['A second instrument', 'Deeper harmony', 'A new genre', 'Playing live', 'Recording other people'] }
  ],
  ex: [
    ["Release", "Publish the EP. Send it personally to ten people, including your three listeners from week 49."],
    ["Week 1 against week 52", "Play your week 1 recording, then the EP. Sit with it for a minute."],
    ["Retrospective", "Write one page: what worked, what you would skip, which three pages changed you most."],
    ["Teach week 1", "Sit someone down at the MPK mini and take them through page one. Teaching it is the final test of whether you own it."],
    ["Plan the next year", "Choose one direction from the list above. Write your own first four pages in this format: idea, exercises, a piece to make, a test."]
  ],
  make: "A released EP, a one-page retrospective, and four pages of your own next curriculum.",
  teach: "Teach week 1 to another person.",
  pass: "Phase 6 exit test. A 4-track EP, released publicly." });

})(w => window.WEEKS.push(w));
