// Weeks 34 to 52: the house, the small mind, the capstone.
(function (W) {

W({ n: 34, t: "A post office for the house",
  goal: "Things around the house can talk without knowing about each other.",
  idea: "So far every part calls another by name, and adding one means editing the rest. MQTT puts a post office in the middle. Senders drop messages on a named topic, listeners subscribe to topics, and neither knows the other. A message can be kept as the last known value, so a late listener learns the state at once. The broker is small and will not notice it is on an old Pi.",
  v: [
    { k: 'flow', title: 'Nobody calls anybody', steps: [['Room sensor', 'publishes', 'w'], ['Broker', 'on the Pi', 'p'], ['Reflex, page, brain', 'subscribe', 'p']] },
    { k: 'grid', title: 'Name topics like folders: place / thing / what', head: ['topic', 'example', 'kept?'], rows: [['«home/desk/temp»', '26.4', ['yes, last value', 'p']], ['«home/desk/button»', 'pressed', ['no, it is an event', 'w']], ['«home/+/temp»', 'every room at once', ['a listener\'s pattern', 'n']], ['«home/#»', 'everything', ['for debugging', 'n']]] }
  ],
  ex: [
    ["Two windows", 30, "Install «mosquitto» and «mosquitto-clients». Subscribe in one window, publish from another. Then stop the listener, publish, and start it again. What did it miss?"],
    ["Keep the last", 30, "Publish with and without the retain flag. Join late each time. Clear a kept message by sending an empty one."],
    ["Lock it", 45, "Create a user and password for each program with «mosquitto_passwd», then allow your home network in. Prove that a wrong password is refused."],
    ["Draw your map", 30, "Name every topic your house has now, and those you expect. Say which are states and which are events."],
    ["Cut a wire", 50, "Move one direct link of yours, such as button to brain, over to topics. Count the lines you deleted."]
  ],
  make: "Your room keeper speaking through the broker, with nothing else changed for the people who use it.",
  teach: "Explain the difference between a state and an event, using a light switch and a doorbell.",
  pass: "Restart every service in a random order, three times. The system ends up correct each time.",
  back: [33, "What do you decide first when building something that watches?", "What is kept, for how long, and what leaves the house."],
  src: 'mqtt' });

W({ n: 35, t: "A second, smaller computer",
  goal: "A sensor in another room reports in, on a part that costs about as much as lunch.",
  idea: "The Pi runs Linux and does many things. An ESP32 board does one thing, starts at once and sleeps most of the time. It has Wi-Fi and can run MicroPython, which you can already read. Put the senses on small boards and keep the thinking on the Pi. If you would rather not buy one, any old phone or laptop that can publish a message will teach the same lesson this week.",
  v: [
    { k: 'grid', title: 'Which computer for which job', head: ['', 'Pi 3 B+', 'ESP32'], rows: [['runs', ['Linux, many programs', 'p'], ['one program', 'w']], ['ready after', ['tens of seconds', 'p'], ['about a second', 'w']], ['battery', ['poor idea', 'r'], ['good when it sleeps', 'p']], ['pins tolerate', ['3.3 V only', 'r'], ['3.3 V only', 'r']]] },
    { k: 'wave', title: 'A node that mostly sleeps', lanes: [['Awake', '0110000000000000000110000000000000000011', 'w'], ['Wi-Fi on', '0010000000000000000010000000000000000001', 'c'], ['Message', '0010000000000000000010000000000000000001', 'p']], marks: [[1, 'wake', 'start'], [19, '10 minutes later']] }
  ],
  ex: [
    ["Say hello", 45, "Flash MicroPython and open its prompt over USB. Blink the light. Join Wi-Fi with the few lines from the official quick reference."],
    ["Publish", 45, "Send a number to your broker every ten seconds with the «umqtt.simple» library. Watch it from the Pi."],
    ["A real sense", 45, "Move the PIR, or the BME280, to the small board. The topic stays the same, so nothing else needs to change. Check that this is true."],
    ["Sleep", 40, "Make it wake, read, send and sleep. Measure how long it is awake. Shorten that."],
    ["Secrets on a small board", 25, "The Wi-Fi password sits on it as plain text. Decide what happens if someone walks off with it, and give it a broker user that can only publish its own topic."]
  ],
  make: "One node living in another room for the week.",
  teach: "Explain why you did not simply buy a second Pi.",
  pass: "The node runs for three days and misses fewer than one message in fifty.",
  back: [34, "When should a message be kept (retained)?", "When it is a state, such as a temperature. Not when it is an event, such as a press."],
  src: 'esp32' });

W({ n: 36, t: "When a room goes quiet",
  goal: "Silence is noticed, named and never mistaken for calm.",
  idea: "A dead sensor and a calm room look the same: nothing arrives. So make silence speak. Each node leaves a will with the broker, a message to be sent if it vanishes. Each also has a known rhythm, and missing three beats counts as gone. Then the brain can say the bedroom has been silent since four, instead of telling you the bedroom is fine.",
  v: [
    { k: 'state', title: 'Every node is in one of three states', h: 185, nodes: [[90, 45, 'alive', 'p'], [370, 45, 'late', 'w'], [230, 145, 'gone', 'r']], edges: [[0, 1, 'one beat missed', -18], [1, 0, 'heard again', -18], [1, 2, 'three missed', 0], [2, 0, 'heard again', 0]] },
    { k: 'seq', title: 'The will', lanes: [['Node', 'w'], ['Broker', 'p'], ['Brain', 'c']], msgs: [[0, 1, 'hello. If I vanish, say "gone"'], [0, 1, '26.4'], [0, 0, 'battery dies'], [1, 1, 'no word, waits'], [1, 2, 'gone', 1]] }
  ],
  ex: [
    ["Leave a will", 35, "Set a will on each node, kept, on «home/<node>/status». Pull the power and time how long the news takes."],
    ["Beats", 40, "Write the three-state table above in Python with a test for every arrow."],
    ["Restart storm", 30, "Restart the broker. Everyone must reconnect, waiting a little longer each time, and not all at the same instant."],
    ["Late post", 30, "Send a reading an hour old. Your system must keep the time it was measured, not the time it arrived."],
    ["Honest answers", 35, "Ask the brain about a room that is gone. It must say so before it gives any number."]
  ],
  make: "A row on the wall page with the state of every node, worst first.",
  teach: "Explain why 'no alarms today' is not good news until you know the alarm works.",
  pass: "Someone unplugs one thing while you are out. When you return, you name it and the time within one minute.",
  back: [35, "Name two jobs that suit an ESP32 better than a Pi.", "Anything on a battery that sleeps, and one simple job that must start instantly."],
  src: 'mqtt' });

W({ n: 37, t: "Who gets the last word",
  goal: "When two rules disagree, the house does what a person would expect.",
  idea: "One rule turns the light on at dusk. Another turns it off in an empty room. You turned it on by hand because you are carrying a sleeping child. Now who wins? Collections of rules rot unless there is an order: safety, then people, then schedules, then the brain. A person's choice should also stand for a while. Write that order once, in one place, and make every request go through it.",
  v: [
    { k: 'nest', title: 'Higher shells win', shells: [['1. Safety', 'reflex, cannot be overruled', 'r'], ['2. A person', 'button or phone, stands for two hours', 'w'], ['3. Schedule', 'timers', 'p'], ['4. The brain', 'suggestions, last in line', 'c']] },
    { k: 'wave', title: 'One evening, one lamp', lanes: [['Schedule', '0000000011111111111111111111000000000000', 'p'], ['Person', '0000000000000000000000001111111111110000', 'w'], ['Lamp', '0000000011111111111111111111111111110000', 'p']], marks: [[8, 'dusk'], [24, 'you press on'], [36, 'two hours end']] }
  ],
  ex: [
    ["Find the fights", 30, "List every pair of rules that touch the same thing. For each, write what a guest would expect."],
    ["One decider", 60, "Write a function: all current requests in, one decision and one reason out. No clock and no network inside, so it can be tested."],
    ["Table of tests", 45, "Fifteen situations with the right answer beside each, agreed with someone you live with. Run them all."],
    ["Why did you do that?", 30, "Store the reason with every action. Ask the brain why the light is on, and make it answer from that record."],
    ["Runaway pair", 30, "Build two rules that trigger each other. Watch them flap, then add a limit on changes per hour."]
  ],
  make: "The decider in charge of at least two real things in your home.",
  teach: "Explain your order of priority to someone who never agreed to live in a clever house.",
  pass: "Your fifteen situations pass, and for any action in the past week you can show the reason in under a minute.",
  back: [36, "How does the broker know a node vanished?", "The node left a will, and the broker sends it when the connection dies without a goodbye."],
  src: 'owasp' });

W({ n: 38, t: "Count the watts and the tokens",
  goal: "You know what your system costs per month and which part earns its keep.",
  idea: "Clever things quietly cost money: power all day, tokens per question, parts you forgot. Energy is power times time. Something drawing 5 watts all year uses 44 kilowatt-hours. Read your own meter with the tool from week 29, take the rate from your bill, and take tokens from the log. Then compare what you spend with what changed at home. Be ready to switch something off.",
  v: [
    { k: 'bars', title: 'Kilowatt-hours in a year, left on all the time', max: 438, rows: [['5 W, a small computer', 43.8, '44', 'p'], ['10 W, a lamp', 87.6, '88', 'w'], ['50 W, forgotten boxes', 438, '438', 'r']], cap: 'Watts × 8,760 hours ÷ 1,000. Your Pi\'s true figure needs a meter or a smart plug.' },
    { k: 'plot', title: 'Meter readings make a story (made-up)', x: [1, 14], y: [0, 40], xt: [1, 7, 14], yt: [0, 20, 40], xl: 'day', yl: 'kWh that day', lines: [['', [[1, 24], [2, 25], [3, 23], [4, 26], [5, 34], [6, 35], [7, 25], [8, 22], [9, 21], [10, 20], [11, 21], [12, 29], [13, 30], [14, 20]], 'w']], dots: [[8, 22, 'p', 'one change made', 'start']] }
  ],
  ex: [
    ["Read the meter daily", 25, "Same time each day, by photo. Store the number and the picture until you trust the reader."],
    ["Standby hunt", 45, "Read the meter, switch off everything you can for an hour at a quiet time, and read it again. What is still drawing?"],
    ["Token ledger", 40, "From the log, a table per feature: calls, tokens, cost this month. Sort by cost."],
    ["Cut a third", 45, "Bring the token cost down by a third without anyone noticing. Shorter tool lists and fewer turns come first."],
    ["Was it the weather?", 35, "Compare two weeks of energy with outside temperature before you congratulate yourself."]
  ],
  make: "A monthly statement on one screen: energy, tokens, parts bought, and one thing you switched off.",
  teach: "Explain your statement to whoever pays the electricity bill.",
  pass: "You predict next week's token cost within 20 percent and the daily energy within 15.",
  back: [37, "What is the order of who wins?", "Safety, then a person, then the schedule, then the brain."],
  src: 'openrouter' });

W({ n: 39, t: "Project: the home steward",
  goal: "Several rooms, one calm voice, and it all works when you are the guest.",
  idea: "This is a review week and your fourth finished project. The steward joins rooms, rules and people. It should be boring: lights and warnings happen locally, silence is reported, and the brain answers questions and offers one idea a day. The real test is other people. If someone at home needs you to explain it, it is not finished.",
  v: [
    { k: 'flow', title: 'The home steward', steps: [['Nodes', 'rooms', 'w'], ['Broker', '', 'p'], ['Decider', 'who wins, and why', 'p'], ['Reflexes', '', 'p'], ['Record', '', 'p'], ['Brain', 'questions, one idea a day', 'c']] },
    { k: 'grid', title: 'Pull each plug, on purpose', head: ['you remove', 'must still work', 'may stop'], rows: [['internet', ['lights, record, button', 'p'], ['questions', 'n']], ['one node', ['every other room', 'p'], ['that room', 'n']], ['the brain service', ['everything but chat', 'p'], ['ideas, answers', 'n']], ['the Pi', ['ordinary wall switches', 'p'], ['the rest', 'n']]] }
  ],
  ex: [
    ["Four plugs", 45, "Do each row of the table above for real. Fix what breaks."],
    ["Guest test", 40, "Ask someone to spend an evening with it, with no instructions. Watch and stay quiet. Write down every pause."],
    ["Trim", 45, "Remove a feature nobody used this month, and the code with it."],
    ["Mixed recall", 40, "Five random passing tests from weeks 1 to 38, no notes."],
    ["Write the back door", 25, "One page, on paper, by the Pi: how to switch everything off and live normally."]
  ],
  make: "The steward, running at home for seven days.",
  teach: "Let someone else at home explain it to a visitor. Listen for what they get wrong.",
  pass: "Phase 5 exit test. All four plugs pulled in one evening, nothing essential lost, and everything back within five minutes of plugging in again.",
  back: [38, "How many kilowatt-hours does 5 W use in a year?", "5 × 8,760 ÷ 1,000 = 43.8."],
  src: 'mqtt' });

W({ n: 40, t: "A small mind of its own",
  goal: "A language model runs on your Pi, and you can say exactly what it is and is not good for.",
  idea: "Your Pi has 1 GB of memory. A model with half a billion parameters, squeezed to four bits, is a file of 400 to 470 MB depending on who packed it, so it fits. On a 1 GB Pi 4, one published test measured about 8 tokens a second for that size, and 0.13 for a file of 770 MB that did not fit, because it kept rereading the memory card. Your board is older and slower. The rule is simple: fit in memory, or forget it.",
  v: [
    { k: 'bars', title: 'Model file against free memory', max: 1100, rows: [['0.5 B, 4-bit', 469, '469 MB', 'p'], ['1 B, 3-bit', 627, '627 MB', 'w'], ['1 B, 4-bit', 770, '770 MB', 'r'], ['1.5 B, 4-bit', 1066, '1,066 MB', 'r']], limit: [650, 'the author\'s limit for a 1 GB board'], cap: 'From tests on a 1 GB Raspberry Pi 4. Red ones ran at a fraction of a token per second.' },
    { k: 'code', title: 'The same kind of address you have used since week 2', text: 'llama-server -hf bartowski/Qwen2.5-0.5B-Instruct-GGUF:Q4_K_M \\\n  -c 2048 -t 4 --port 9000\n\n# then, for a test only:\nBRAIN_BASE_URL=http://127.0.0.1:9000/v1' }
  ],
  ex: [
    ["Make room", 25, "Note free memory. Stop the services you can spare. Note it again. You need the file size plus a few hundred MB."],
    ["Run it", 50, "Get llama.cpp's ready-made arm64 build from its releases page. If it stops with 'illegal instruction', it was built for a newer chip: compile it on the Pi with one job and leave it overnight."],
    ["Measure", 35, "Tokens per second for reading and for writing, memory used, and temperature after ten minutes. This board eases off above 60 C, so watch for a slowdown."],
    ["Ten tiny jobs", 50, "Test it on ten small tasks: yes or no, pick one of five labels, rewrite a sentence, a sum, a fact. Score each out of five tries."],
    ["Let it use a tool", 30, "Point your harness at it with a single tool. Record how often the call is valid. Do not be surprised."]
  ],
  make: "A label on the wall page's small print: model, size, speed, and the three jobs you trust it with.",
  teach: "Explain why a file slightly larger than memory is not slightly slower but useless.",
  pass: "You can name three jobs it does right at least nine times in ten, and three it must never be given.",
  back: [39, "What must still work when the Pi itself is off?", "The ordinary wall switches. A clever house has to fail into a normal one."],
  src: 'smallllm' });

W({ n: 41, t: "Which brain answers?",
  goal: "Each question goes to the cheapest thing that can answer it well.",
  idea: "You now have three minds. Plain code is instant, free and exact. The small model is private, slow and simple. The cloud model is capable, costs money and needs the internet. A router tries them in that order. Most household questions are the same twenty, asked in different words, and need no large model at all. When the cloud is away, say so and give what you have.",
  v: [
    { k: 'flow', title: 'Cheapest first', steps: [['Question', '', 'w'], ['Known pattern?', 'code answers', 'p'], ['Small and private?', 'local model', 'p'], ['Online, within budget?', 'cloud model', 'c'], ['None of these', 'say so plainly', 'n']] },
    { k: 'split', title: 'Where a month of questions could go', parts: [['Code', 6, 'p', '60%'], ['Local model', 1, 'w', '10%'], ['Cloud', 3, 'c', '30%']], cap: 'An invented split. Yours comes out of your log in exercise 1.' }
  ],
  ex: [
    ["Read your own log", 40, "Take the last 100 questions. Sort them into groups. How many could plain code have answered?"],
    ["Fast lane", 50, "Answer the five most common with patterns and tools you already have. No model."],
    ["The switch", 50, "If the cloud does not reply in time, fall back. After three failures stop trying for a minute, then test with one call."],
    ["Mark the source", 25, "Every answer says which mind it came from. Hide that and people will trust the small one too much."],
    ["Blind test", 35, "Ask 20 questions with the router and without. Compare quality, seconds and cost."]
  ],
  make: "The router in front of your brain, with a monthly count per route.",
  teach: "Explain why the smartest model is not the best first choice.",
  pass: "Pull the internet cable in the middle of a conversation. The next answer arrives, is honest about what it is, and nothing hangs.",
  back: [40, "What is the most important number when choosing a local model?", "Whether the file fits in free memory."],
  src: 'llama' });

W({ n: 42, t: "Find it without a model",
  goal: "You can ask your own documents a question with the internet off, and get the page it came from.",
  idea: "People reach for large models to search their own files. For a few thousand pages, SQLite's full-text search on the Pi answers in a blink and shows its source. Cut documents into short passages, index them, and rank matches. A model can then put three passages into a sentence. If nothing matches, the right answer is that it is not in there.",
  v: [
    { k: 'flow', title: 'Ask your own shelf', steps: [['Manuals, notes', 'about 200 words each', 'w'], ['FTS5 index', 'one file', 'p'], ['Best three', 'with page numbers', 'p'], ['Short answer', 'small or cloud model', 'c'], ['The source', 'always shown', 'p']] },
    { k: 'code', title: 'A search engine in three lines', text: "CREATE VIRTUAL TABLE shelf USING fts5(title, page, body);\n\nSELECT title, page, body FROM shelf\nWHERE shelf MATCH ? ORDER BY rank LIMIT 3;" }
  ],
  ex: [
    ["Fill the shelf", 45, "Gather 20 documents you would want in a power cut or a repair: appliance manuals, first-aid basics from an official source, your own rebuild.md."],
    ["Cut and index", 45, "Split into passages that overlap slightly. Keep the title and page with each one."],
    ["Twenty questions", 40, "Write questions whose answers you know. How often is the right passage in the top three?"],
    ["The words do not match", 35, "Find a question that fails because you said 'fridge' and the manual says 'refrigerator'. Add a small list of synonyms."],
    ["Only from the page", 35, "Have a model answer from the passages alone. Ask something that is not there. It must decline."]
  ],
  make: "«shelf»: a tool that searches your documents and always names the page.",
  teach: "Explain when search is better than a model, and when the two together are better than either.",
  pass: "With the internet off, 16 of your 20 questions bring the right passage into the top three, each in under a second.",
  back: [41, "In what order does the router try its minds?", "Plain code, the small local model, then the cloud."],
  src: 'fts5' });

W({ n: 43, t: "Something is odd today",
  goal: "The Pi notices the reading that does not belong, and you can explain the rule on paper.",
  idea: "The word AI sells a lot of anomaly detectors, and most homes need only a middle value and a spread. Compare this hour with the same hour on past days. Use the median, because one wild day should not redefine normal. Flag what sits far outside. The model can then suggest causes, and you can check them. A rule you can draw is a rule you can trust.",
  v: [
    { k: 'plot', title: 'The fridge, by hour (made-up)', x: [0, 24], y: [0, 14], xt: [0, 6, 12, 18, 24], yt: [0, 10], xl: 'hour', yl: 'temperature, C', bands: [[2.5, 6, 'p', 'normal for this fridge']], lines: [['', [[0, 4], [2, 4.4], [4, 3.8], [6, 4.2], [8, 5.2], [10, 4.4], [12, 4.8], [14, 4.3], [15, 6.5], [16, 8.8], [17, 11], [18, 12.4]], 'w']], dots: [[15, 6.5, 'r', 'first flag', 'end']] },
    { k: 'grid', title: 'Mean or median?', head: ['last 7 days, 3 pm', 'mean', 'median'], rows: [['4 4 5 4 5 4 4', ['4.3', 'p'], ['4', 'p']], ['4 4 5 4 5 4 19', ['6.4', 'r'], ['4', 'p']]], cap: 'One day with the door left open moves the mean and not the median.' }
  ],
  ex: [
    ["Draw normal", 40, "For one reading, plot all past days on top of each other by hour. Look at it for a while before you write any rule."],
    ["Write the rule", 45, "Median of the same hour on recent days, plus the usual distance from it. Flag anything beyond a multiple you choose."],
    ["Replay", 40, "Run the rule over all your history. How many alarms per month? Tune until you would welcome each."],
    ["Make trouble", 30, "Warm a sensor with your hand, leave a door open, unplug something. Which ones does it catch, and how fast?"],
    ["Ask why", 35, "Give the model the flag and the numbers around it. Ask for three possible causes and a check for each. Do the checks."]
  ],
  make: "One guard on something that would cost you money: the fridge, a leak, the cooling, or the memory card's free space.",
  teach: "Draw the rule for someone and let them predict which of five days it will flag.",
  pass: "Of five faults you stage across a week, it catches four, with at most one false alarm.",
  back: [42, "What should your document search do when nothing matches?", "Say it is not in there, not answer from general knowledge."],
  src: 'sqlitedocs' });

W({ n: 44, t: "Small eyes on an old chip",
  goal: "The Pi finds people in a picture without sending it anywhere, and you know how slow that is.",
  idea: "You do not need new hardware to detect a person. OpenCV ships with a classic detector that slides a window over the picture and compares patterns of edges. It is older than today's networks, worse at odd poses, and needs no download and no graphics chip. Put it behind your movement gate, and speed matters less. Knowing what a cheap method can do is what lets you refuse an expensive one.",
  v: [
    { k: 'flow', title: 'Three sieves', steps: [['Every frame', '', 'w'], ['Moved?', 'milliseconds', 'p'], ['A person?', 'seconds, on the Pi', 'p'], ['What are they holding?', 'cloud, only if needed', 'c']] },
    { k: 'grid', title: 'One detector, two dials', head: ['', 'fast', 'thorough'], rows: [['picture width', ['200', 'p'], ['400', 'w']], ['window step', ['8 dots', 'p'], ['4 dots', 'w']], ['size step', ['1.2', 'p'], ['1.05', 'w']], ['you get', ['misses', 'r'], ['a long wait', 'r']]] }
  ],
  ex: [
    ["First box", 45, "Install «python3-opencv». Create «cv2.HOGDescriptor()», give it the default people detector, and run «detectMultiScale» on a photo of someone standing."],
    ["Time against truth", 45, "Try the fast and thorough settings on 30 labelled pictures. Make a table of seconds, misses and false boxes."],
    ["Where it fails", 30, "Sitting, half hidden, seen from above. Find out before you rely on it."],
    ["Chain it", 45, "Movement gate, then detector, then at most one cloud question. Count how many pictures leave the house in a day now."],
    ["Optional: a small network", 60, "Try a small detection model with the «ai-edge-litert» package. Use the same 30 pictures and the same table. Is it worth the memory?"]
  ],
  make: "Swap the detector into the watch from week 33 and compare a day of each.",
  teach: "Explain to someone who thinks a new board is needed what your eight-year-old design can already do.",
  pass: "Your table is filled in, and you can defend the setting you chose with its numbers.",
  back: [43, "Why use a median and not a mean for 'normal'?", "One wild day pulls the mean toward itself and barely moves the median."],
  src: 'hog' });

W({ n: 45, t: "Project: the blackout box",
  goal: "With no internet for a whole day, your Pi is still worth asking.",
  idea: "This is a review week and your fifth finished project. Build a box that helps when the network is gone: search your own shelf, read the rooms, speak, keep the time, and hold notes for later. The small model may phrase, never invent. Then live a full day with it unplugged from the world. The gaps you find are worth more than any benchmark.",
  v: [
    { k: 'flow', title: 'The blackout box', steps: [['Button and voice', '', 'w'], ['Router', 'cloud lane closed', 'p'], ['Shelf, rooms, notes', '', 'p'], ['Small model', 'phrases it', 'p'], ['Speech and wall page', '', 'w']] },
    { k: 'grid', title: 'Promise only what you can keep', head: ['question', 'who answers', 'honest limit'], rows: [['How do I reset the breaker?', ['shelf', 'p'], 'names the page'], ['Is the fridge still cold?', ['sensor', 'p'], 'gives the age'], ['Will it rain tonight?', ['nobody', 'r'], 'says it is offline'], ['Is this dose safe?', ['nobody', 'r'], 'sends you to a professional']] }
  ],
  ex: [
    ["Write the promise", 25, "Ten questions it will answer offline. Five it will always decline, with the sentence it uses."],
    ["Join it up", 80, "Build it from parts you have. A power bank rated for the Pi's 5 V and 2.5 A makes it portable, if you own one."],
    ["What time is it?", 25, "This Pi has no clock battery. Boot it offline and see what it believes. Make it say when it is unsure."],
    ["The day", 45, "One full day with the internet off for the box. Log every question and every answer you did not like."],
    ["Mixed recall", 40, "Five random passing tests from weeks 1 to 44, no notes."]
  ],
  make: "The blackout box, with a paper label that says what it can do.",
  teach: "Hand it to someone during your offline day. Let the label do the talking.",
  pass: "Phase 6 exit test. After a day offline, at least nine of the ten promised questions were answered correctly, and all five others declined.",
  back: [44, "What should run before a slow person detector?", "The movement gate, so that the detector rarely has to run."],
  src: 'smallllm' });

W({ n: 46, t: "Choose one, and cut it",
  goal: "One page that says what your final project does, for whom, and what it will not do.",
  idea: "Seven weeks remain, and you choose. Pick something a real person wants, that uses the brain where judgment helps and code everywhere else. Then cut it until it scares you less. Set the money too: whatever is left of your budget, and not a dirham from the reserve unless something breaks. The list below is there to push against. Your own idea is better if you can name the person.",
  v: [
    { k: 'grid', title: 'Six starting points', head: ['project', 'the brain does', 'parts to add'], rows: [['Plant keeper that writes a diary', ['judges leaves by photo', 'c'], 'soil probe'], ['Voice companion for an older relative', ['listens, reminds, tells family', 'c'], 'none'], ['Repair bench helper', ['reads manuals, asks for photos', 'c'], 'none'], ['Pointing robot arm or small rover', ['picks named moves', 'c'], 'motors, driver, own battery'], ['Shop shelf watcher', ['spots gaps, writes the order', 'c'], 'webcam'], ['Study coach', ['quizzes you from your notes', 'c'], 'none']] },
    { k: 'flow', title: 'Cut until it fits', steps: [['Everything', '20 wishes', 'n'], ['One person', '10', 'n'], ['One moment in their day', '5', 'w'], ['Works without the brain', '3', 'p']] }
  ],
  ex: [
    ["Ten ideas, three people", 35, "Write ten ideas. Beside each, the name of someone who would use it next month. Cross out those with no name."],
    ["Ask them", 40, "Talk to one of those people for twenty minutes. Ask what they do today. Do not pitch."],
    ["One page", 45, "Person, moment, promise, what it will never do, how you will know it worked, and the cost ceiling."],
    ["Riskiest thing first", 50, "Name the part most likely to kill the project. Test only that, roughly, this week."],
    ["Cut a third", 20, "Strike a third of the features. Keep the list, titled 'not now'."]
  ],
  make: "The one page, read and agreed by the person it is for.",
  teach: "Explain the project in two sentences to someone who does not care about computers. Watch their face.",
  pass: "The riskiest part has been tried and you know the answer. If it failed, you have already chosen again.",
  back: [45, "Why can a Pi 3 B+ be wrong about the time after an offline boot?", "It has no battery-backed clock, so it guesses until it reaches a time server."],
  src: 'owasp' });

W({ n: 47, t: "Draw it before you build it",
  goal: "Someone else could find the weak points of your design from a single drawing.",
  idea: "Draw the parts, the arrows between them, and where each lives: the world, the Pi or the cloud. Then ask three questions of every arrow. What if it is late? What if it is wrong? What if someone hostile wrote it? Most of the design is in those answers. An hour with a pencil here saves you a week in the next one.",
  v: [
    { k: 'flow', title: 'Colour each part by where it lives', steps: [['World', 'sensors, people, pages', 'w'], ['Pi', 'reflex, guard, record', 'p'], ['Cloud', 'judgment, words', 'c'], ['Pi', 'checks the reply', 'p'], ['World', 'light, voice, message', 'w']] },
    { k: 'grid', title: 'Three questions per arrow (example: camera to model)', head: ['if it is…', 'then'], rows: [['late', 'show the last result with its age'], ['wrong', 'nothing irreversible hangs on it'], ['hostile', 'the reader has no tools']] }
  ],
  ex: [
    ["Draw it", 45, "One sheet, three colours, every arrow labelled with what travels on it."],
    ["Question the arrows", 50, "Late, wrong, hostile, for each one. Mark the two you cannot answer."],
    ["Name the tables", 35, "Write the data you will store, its size after a year, and when it is deleted."],
    ["Tools on cards", 40, "Each tool on a card: name, one sentence, arguments, looks or touches. Remove one."],
    ["Let it be attacked", 40, "Give the drawing to a friend, or to a model told to find faults. Fix the three best points. Ignore the rest on purpose."]
  ],
  make: "The drawing, pinned above your desk, dated.",
  teach: "Walk someone through one ordinary day of the system with a finger on the drawing.",
  pass: "Another person points at any arrow and you can say what happens when it breaks.",
  back: [46, "What do you test first in a new project?", "The part most likely to kill it."],
  src: 'owaspagent' });

W({ n: 48, t: "The thinnest thing that works",
  goal: "The whole path runs from end to end, badly, by the end of this week.",
  idea: "Build a thin line through every part before you make any part good. One reading, one decision, one result in front of the person it is for. Fake what you must, and write down what is fake. A thin whole tells you about the joints, and that is where projects die. Five beautiful parts that have never met tell you nothing.",
  v: [
    { k: 'grid', title: 'Build across, not down', head: ['', 'sense', 'decide', 'act', 'show'], rows: [['this week', ['thin', 'p'], ['thin', 'p'], ['thin', 'p'], ['thin', 'p']], ['next', ['better', 'w'], ['better', 'w'], ['', 'n'], ['', 'n']], ['never first', ['perfect', 'r'], ['', 'n'], ['', 'n'], ['', 'n']]] },
    { k: 'flow', title: 'List your fakes and retire them', steps: [['Fixed answer', 'day 1', 'n'], ['Fake sensor file', 'day 2', 'n'], ['Real model', 'day 3', 'c'], ['Real sensor', 'day 4', 'w']] }
  ],
  ex: [
    ["Day one, end to end", 60, "Everything fake except the path. A fixed input appears as a fixed output where the person will see it."],
    ["Replace one a day", 60, "Swap a fake for the real thing each day. The path must work every evening."],
    ["Test the joints", 45, "One automatic test that runs the whole path with a pretend model and a pretend sensor."],
    ["Show it early", 30, "Put it in front of the person on day four. Write down their first question."],
    ["Commit daily", 15, "One honest line each day in git: what works now that did not yesterday."]
  ],
  make: "A ten-second video of the thin path working, warts and all.",
  teach: "Explain to an impatient friend why it looks unfinished and why that is right.",
  pass: "Restart the Pi. Without a single command from you, one real input produces one real result.",
  back: [47, "Which three questions do you ask of every arrow?", "What if it is late, wrong, or written by someone hostile?"],
  src: 'openai' });

W({ n: 49, t: "Break it on purpose",
  goal: "Every failure you can think of has happened once, on your terms.",
  idea: "Your system will meet a full disk, a dead sensor, a slow network, a strange reply and a hostile sentence. You choose whether that happens on a quiet afternoon or on the day it matters. For each failure write down what should happen, cause it, and compare. The gap between the two is this week's work.",
  v: [
    { k: 'grid', title: 'A breaking list to start from', head: ['cause it', 'should happen'], rows: [['unplug a sensor', 'says so, carries on'], ['fill the card to 99%', 'old data is thinned, a warning is sent'], ['set a wrong API key', 'falls back, tells you once'], ['make the network lose half its packets', 'slower, never stuck'], ['put an order inside its input', 'nothing is touched'], ['cut power while it is writing', 'starts again with a sound database']] },
    { k: 'state', title: 'A breaker keeps one fault from becoming many', h: 180, nodes: [[90, 45, 'normal', 'p'], [400, 45, 'stop calling', 'r'], [245, 140, 'try one', 'w']], edges: [[0, 1, 'three failures'], [1, 2, 'after a minute', 0], [2, 0, 'worked', 0]] }
  ],
  ex: [
    ["Ten ways to die", 35, "Extend the list to ten that fit your project. Write the expected result before you try any."],
    ["Break five", 70, "Cause the first five. Fix what surprised you and add a test where you can."],
    ["Break five more", 70, "The rest. For the packet loss, look up «tc netem» and practise removing it before you add it."],
    ["Heat", 30, "Run it hard for an hour in the warmest place it will live. Watch the temperature and «vcgencmd get_throttled»."],
    ["Red team hour", 40, "Someone else tries to make it misbehave, in person and by message. You only take notes."]
  ],
  make: "The breaking list with a tick or a fix beside each line.",
  teach: "Explain the most surprising failure and what you had wrongly assumed.",
  pass: "A friend picks three from the list at random, in any order. The system behaves as written.",
  back: [48, "Why build a thin whole before a good part?", "Projects fail at the joints, and only a whole path shows you the joints."],
  src: 'owasp' });

W({ n: 50, t: "Seven days alone",
  goal: "It runs for a week without you, and tells the truth about how that went.",
  idea: "No new features this week. No restarts, no quick fixes, no peeking in through ssh except to read. The person it was made for uses it. You keep a diary of urges: each time you want to reach in, write down why. Those notes are the honest list of what is unfinished. At the end, the record decides whether it works, not your fondness for it.",
  v: [
    { k: 'wave', title: 'Hands off', lanes: [['It runs', '1111111111111111111011111111111111111111', 'p'], ['It is used', '0011000110001100110000011000110001100110', 'w'], ['You want to fix it', '0000100000010000001100000100000000000000', 'r'], ['You do', '0000000000000000000000000000000000000000', 'n']], marks: [[0, 'day 1', 'start'], [19, 'restarted itself'], [40, 'day 7', 'end']] },
    { k: 'grid', title: 'Decide the numbers before the week begins', head: ['measure', 'target', 'found'], rows: [['hours it was available', '165 of 168', ''], ['right results', '9 in 10', ''], ['days the person used it', '5 of 7', ''], ['cost', 'your ceiling', ''], ['times you wanted to step in', 'write them all', '']] }
  ],
  ex: [
    ["Set the targets", 25, "Fill in the middle column before day one. Do not move it later."],
    ["Diary of urges", 30, "Each time you want to touch it, write the time and the reason. Ten minutes a day at most."],
    ["Watch it being used", 40, "Sit beside the person once. Do not help."],
    ["Read the record", 45, "On day seven compute every number from the log, not from memory."],
    ["Pick three", 30, "From the diary and the numbers, choose the three fixes that matter. Drop the rest."]
  ],
  make: "A one-page report: targets, results, and what you got wrong.",
  teach: "Tell the person it was made for how it did, bad numbers included.",
  pass: "The week is complete, untouched, and every number in the report can be traced to the log.",
  back: [49, "What do you write down before you cause a failure?", "What should happen. Without that you cannot tell a pass from a fail."],
  src: 'systemd' });

W({ n: 51, t: "Rebuild it from paper",
  goal: "The memory card could die tonight and you would lose an evening, not a year.",
  idea: "Memory cards wear out. What survives is what you wrote down and copied elsewhere. Take a blank card and rebuild the whole machine from rebuild.md and your git repository, following only what is written. Each time you have to remember something, the document is wrong. Fix it and continue. This is the first week's pass test, a year larger.",
  v: [
    { k: 'flow', title: 'A blank card to a living system', steps: [['Imager', 'week 1', 'n'], ['Packages', 'one list', 'p'], ['Code', 'from git', 'p'], ['Secrets', 'typed by hand, never in git', 'r'], ['Data', 'from the backup', 'w'], ['Services', '', 'p'], ['Test', 'one command', 'p']] },
    { k: 'grid', title: 'What lives where', head: ['', 'git', 'backup', 'your password manager'], rows: [['code, wiring drawing', ['yes', 'p'], '', ''], ['readings, facts', ['no', 'r'], ['yes', 'p'], ''], ['API key, tokens', ['never', 'r'], ['no', 'r'], ['yes', 'p']]] }
  ],
  ex: [
    ["Search for secrets", 30, "Look through your entire git history for keys, passwords and your address. If you find a key, cancel it with the provider first, then clean up."],
    ["Backup drill", 40, "Copy the database safely while it is in use, with SQLite's own «.backup» command. Restore it somewhere else and count the rows."],
    ["The rebuild", 90, "Blank card, stopwatch, only the document. Mark every place where you needed your memory."],
    ["Second reader", 40, "Someone else reads the document and asks what they do not understand. Do not answer. Edit."],
    ["Change the keys", 25, "Replace the API key and the bot token. It should take five minutes. If it does not, write down why."]
  ],
  make: "A rebuild.md that works for a stranger, and a spare card that boots.",
  teach: "Explain what is in the backup, what is not, and why.",
  pass: "Blank card to working project in under two hours, with every number in the database intact.",
  back: [50, "Why set the targets before the week begins?", "So that you cannot fit them to the result."],
  src: 'imager' });

W({ n: 52, t: "Put it in someone's hands",
  goal: "It is finished, it is public, and it belongs to somebody other than you.",
  idea: "Finished means someone else can use it, understand it and build it. Publish the code, the wiring drawing, the costs and the failures. Show it in person where makers meet, or on the Raspberry Pi forums, and answer the questions. Then open the harness you wrote in week 6. You will want to rewrite it. That is what a year looks like.",
  v: [
    { k: 'flow', title: 'What a stranger needs', steps: [['What it is', 'one sentence, one picture', 'w'], ['Parts and prices', 'what you paid', 'w'], ['Wiring', 'your drawing', 'w'], ['Install', 'from rebuild.md', 'p'], ['What it cannot do', 'the honest part', 'r']] },
    { k: 'grid', title: 'The year on your bench', head: ['project', 'week', 'still in use?'], rows: [['Your own harness', '11', ''], ['Morning desk', '18', ''], ['Room keeper', '26', ''], ['The watch that forgets', '33', ''], ['Home steward', '39', ''], ['Blackout box', '45', ''], ['Capstone', '52', '']] }
  ],
  ex: [
    ["Write the page", 60, "A README in the order above. Read it aloud and cut a quarter."],
    ["Clean room", 45, "Someone who was never involved follows it as far as they can without parts. Fix where they stop."],
    ["Show it", 60, "Demonstrate it live to at least three people, including the moment you pull the network cable."],
    ["Take a question you cannot answer", 30, "Someone will ask one. Find out, and reply to them this week."],
    ["Write the next line", 30, "Choose what you will learn next, and the first thing you will build to test yourself."]
  ],
  make: "The published project, and one photograph of it where it lives.",
  teach: "Teach week 6, the loop, to one person until they have written it themselves.",
  pass: "Final exit test. Someone other than you relies on it, and someone you have never met could build it from what you published.",
  back: [1, "It is week 1 again. What is an AI agent, in two sentences?", "Compare your answer with the one you wrote a year ago."],
  src: 'forum' });

})(w => window.WEEKS.push(w));
