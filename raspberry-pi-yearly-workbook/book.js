// Builds the book: the pin rail, cover, how-to page, then one page per week from window.WEEKS.
window.PHASES = [
  { name: 'First light', from: 1, to: 4, buy: 'Nothing', rule: 'No desktop, no default password, no key in any file you share.', exit: 'Pull the plug. Within three minutes, untouched, the brain answers again.' },
  { name: 'The brain, by hand', from: 5, to: 11, buy: 'Nothing', rule: 'Python standard library only. No agent framework until week 11.', exit: 'From a blank file, in 90 minutes, a harness that uses a tool, takes no for an answer and stops a runaway.' },
  { name: 'Reach', from: 12, to: 18, buy: 'Nothing', rule: 'No open port to the internet. Anything that touches needs your yes.', exit: 'Seven morning messages on time, one of them on a day with a source blocked.' },
  { name: 'A body', from: 19, to: 26, buy: 'First order, 110 AED at most', rule: 'Draw and compute before you wire. Wire only with the power off. The model never names a pin.', exit: 'A day without internet, and light, needle and data carry on with no gap.' },
  { name: 'Eyes and ears', from: 27, to: 33, buy: 'Nothing. Webcam optional, 45 AED at most', rule: 'Nothing is recorded that you cannot name, date and delete.', exit: 'On day eight, someone else finds no picture older than seven days.' },
  { name: 'The house', from: 34, to: 39, buy: 'One ESP32 board, 35 AED at most', rule: 'Everything must still work by hand with the Pi switched off.', exit: 'Internet, a node, the brain and the Pi unplugged in turn, and nothing essential lost.' },
  { name: 'Its own small mind', from: 40, to: 45, buy: 'Nothing', rule: 'Measure before you believe. If it does not fit in memory, it does not run.', exit: 'A day offline: nine of ten promised questions answered, five others declined.' },
  { name: 'One thing for one person', from: 46, to: 52, buy: 'What is left of the 200 AED', rule: 'Every feature needs the name of someone who wants it.', exit: 'Someone relies on it, and a stranger could build it from what you published.' }
];
{
  const D = window.drawViz, P = window.PHASES, S = window.SOURCES, WEEKS = window.WEEKS.sort((a, b) => a.n - b.n);
  const pad2 = n => String(n).padStart(2, '0'), id = n => 'week-' + pad2(n);
  const phaseOf = n => P.findIndex(p => n >= p.from && n <= p.to);
  const byNumber = n => WEEKS.find(w => w.n === n);

  // passed weeks are remembered in this browser only
  const KEY = 'pi-workbook-passed';
  let passed = new Set();
  try { passed = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { /* no storage: the book still reads fine */ }

  // rail: 52 weeks as header pins, two abreast, grouped by phase
  document.getElementById('rail').innerHTML = `<a href="#cover">Cover</a><a href="#how-to">How to use it</a><a href="#shopping">Parts</a><a href="reference/bench-card.html">Bench card</a>` +
    P.map(p => {
      let pins = '';
      for (let n = p.from; n <= p.to; n++) pins += `<a href="#${id(n)}" data-wk="${n}" aria-label="Week ${n}, ${esc(byNumber(n).t)}" title="${esc(byNumber(n).t)}">${n}</a>`;
      return `<div class="block"><p>${esc(p.name)}</p><div class="pins">${pins}</div></div>`;
    }).join('') + `<p class="tally" id="tally" aria-live="polite"></p>`;

  let html = `<section id="cover" class="cover">
    <div class="cover-text"><h1>Fifty-two weeks with a Raspberry Pi that thinks</h1>
      <p>A workbook for one Raspberry Pi 3 B+, one API key and 200 dirhams of parts. The Pi gets a brain in week 2. After that you take the brain apart, rebuild it, and give it senses, hands and a house to look after.</p>
      <p class="go"><a href="#week-01">Start with week 1</a><a href="#how-to">How the book works</a></p></div>
    ${D({ k: 'board' })}
  </section>`;

  html += `<section class="sheet" id="how-to">
    <h2>How to use this book</h2>
    <p class="goal">One page a week, about an hour a day, six days. You move on when you pass the test, not when the calendar says so.</p>
    <div class="cols">
      <div>
        <h3>Colour tells you where it happens</h3>
        ${D({ k: 'flow', key: true, steps: [['World', 'wires, sensors, people, web pages', 'w'], ['Pi', 'your code, your data', 'p'], ['Cloud', 'the model, paid per token', 'c'], ['Danger', 'refused, broken or too much', 'r']], cap: 'The same four colours in every diagram. When something goes wrong, first ask which colour it is in.' })}
        <h3>A daily hour</h3>
        ${D({ k: 'split', parts: [['Recall', 1, 'n', '10 min'], ['This week\'s exercises', 3, 'p', '35 min'], ['Make', 1.3, 'w', '15 min']], cap: 'Recall means answering from memory before you look. Each page has one question from an earlier week. It should feel slightly hard.' })}
        <h3>The year</h3>
        <table class="year"><thead><tr><th>Weeks</th><th>Phase</th><th>To buy</th></tr></thead><tbody>${P.map(p => `<tr><td>${p.from}–${p.to}</td><td><a href="#${id(p.from)}">${esc(p.name)}</a></td><td>${esc(p.buy)}</td></tr>`).join('')}</tbody></table>
      </div>
      <div>
        <h3>House rules</h3>
        <ul class="rules">
          <li><b>Type it yourself.</b> Ask an assistant to explain code, not to write this week's exercise.</li>
          <li><b>Predict, then run.</b> Say what will happen before you press Enter. Being wrong is the lesson.</li>
          <li><b>3.3 volts.</b> Never connect 5 V to a pin. Never wire with the power on.</li>
          <li><b>Keys live in one private file.</b> Not in code, chat, screenshots or git. Set a monthly limit at your provider.</li>
          <li><b>The model proposes, code decides.</b> Anything that changes the world passes a check it cannot argue with.</li>
          <li><b>Repeat a page</b> if you do not pass it. There are 52 pages, not 52 deadlines.</li>
        </ul>
        <h3>Every sixth day, five lines</h3>
        <ol class="rules"><li>What I made.</li><li>What I could not do.</li><li>One thing I now believe that I did not a week ago.</li><li>What I spent, in dirhams and in tokens.</li><li>What I will repeat next week because of line 2.</li></ol>
        <h3>What you need today</h3>
        <ul class="rules">
          <li>Raspberry Pi 3 B+ and a 5 V, 2.5 A micro-USB supply.</li>
          <li>A memory card of 16 GB or more. The system itself needs 8.</li>
          <li>A laptop and home Wi-Fi.</li>
          <li>A key for any service that is compatible with OpenAI's chat interface and supports tool calling.</li>
        </ul>
      </div>
    </div>
  </section>
  <section class="sheet" id="shopping">
    <h2>Parts, inside 200 dirhams</h2>
    <p class="goal">You buy nothing until you have passed week 18. If you stop before that, you have spent nothing.</p>
    <div class="cols">
      <div>
        ${D({ k: 'bars', title: 'The most each part may cost', max: 45, rows: [['Breadboard kit: wires, LEDs, resistors, buttons', 45, '45 AED', 'w'], ['BME280 sensor board', 35, '35 AED', 'w'], ['PIR motion sensor', 15, '15 AED', 'w'], ['SG90 servo', 15, '15 AED', 'w'], ['ESP32 board', 35, '35 AED', 'w'], ['USB webcam with microphone, optional', 45, '45 AED', 'n']], cap: 'Together 190 AED. These are ceilings, not quotes: if a part costs more, wait or buy it used.' })}
      </div>
      <div>
        <table class="year"><thead><tr><th>Order</th><th>When</th><th>What</th><th>Limit</th></tr></thead><tbody>
          <tr><td>First</td><td>after passing 18</td><td>kit, BME280, PIR, servo</td><td>110 AED</td></tr>
          <tr><td>Second</td><td>after passing 33</td><td>ESP32 board</td><td>35 AED</td></tr>
          <tr><td>Optional</td><td>week 27 or later</td><td>webcam, only if a project needs a fixed eye</td><td>45 AED</td></tr>
          <tr><td>Reserve</td><td>only if needed</td><td>delivery, a spare memory card for week 51, one broken part</td><td>100 AED</td></tr></tbody></table>
        <ul class="rules">
          <li><b>Prices checked.</b> On 25 December 2026 <a href="https://diykit.ae/">diykit.ae</a> listed ESP32 boards from 28.85 AED and an HC-SR04 distance sensor at 15.31. Delivery was 18.50, free from 100 AED. I could not check the other prices.</li>
          <li><b>Ask for pins already soldered</b> on the BME280 and the ESP32. Otherwise you also need a soldering iron.</li>
          <li><b>Free stand-ins.</b> Your phone is camera, microphone and screen. An old USB charger powers the servo. Old earphones are the speaker.</li>
          <li><b>API use is not in the 200.</b> Set its limit separately, with your provider.</li>
        </ul>
      </div>
    </div>
  </section>`;

  WEEKS.forEach(w => {
    const pi = phaseOf(w.n), p = P[pi], s = S[w.src], last = w.n === p.to;
    html += `<article class="sheet" id="${id(w.n)}" data-wk="${w.n}">
      ${w.n === p.from ? `<div class="phase"><h2>${esc(p.name)}</h2><p><b>The rule</b>${esc(p.rule)}</p><p><b>You leave when</b>${esc(p.exit)}</p><p><b>To buy</b>${esc(p.buy)}</p></div>` : ''}
      <header><span class="pin" aria-hidden="true">${w.n}</span><div><p class="where">Week ${w.n}, ${esc(p.name)}</p><h2>${esc(w.t)}</h2><p class="goal">${rich(w.goal)}</p></div></header>
      <div class="cols">
        <div><h3>The idea</h3><p class="idea">${rich(w.idea)}</p>${w.v.map(D).join('')}</div>
        <div><h3>Five exercises</h3><ol class="ex">${w.ex.map(e => `<li><p><b>${esc(e[0])}</b> <span>${e[1]} min</span></p><p>${rich(e[2])}</p></li>`).join('')}</ol></div>
      </div>
      <div class="foot">
        <div><h3>Make</h3><p>${rich(w.make)}</p></div>
        <div><h3>Explain back</h3><p>${rich(w.teach)}</p></div>
        <div class="pass"><h3>${last ? 'Exit test' : 'You pass when'}</h3><p>${rich(w.pass.replace(/^(Phase \d|Final) exit test\. /, ''))}</p>
          <label><input type="checkbox" id="pass-${w.n}" data-n="${w.n}"> I passed this, on the real Pi</label></div>
      </div>
      <details><summary><b>${w.back[0] ? `From memory, week ${w.back[0]}` : 'Before you start'}:</b> ${rich(w.back[1])}</summary><p>${rich(w.back[2])}</p></details>
      <p class="src">${w.lesson ? `<a href="${w.lesson[1]}"><b>${esc(w.lesson[0])}</b></a><br>` : ''}Read at the source: <a href="${s[1]}">${esc(s[0])}</a></p>
      <nav class="turn">${w.n > 1 ? `<a href="#${id(w.n - 1)}">Week ${w.n - 1}</a>` : '<a href="#shopping">Parts</a>'}${w.n < 52 ? `<a href="#${id(w.n + 1)}">Week ${w.n + 1}: ${esc(byNumber(w.n + 1).t)}</a>` : '<a href="#cover">Back to the board</a>'}</nav>
    </article>`;
  });
  document.getElementById('pages').innerHTML = html;

  const show = () => {
    document.querySelectorAll('.pins a').forEach(a => a.classList.toggle('on', passed.has(+a.dataset.wk)));
    document.querySelectorAll('article .pin').forEach(e => e.classList.toggle('on', passed.has(+e.textContent)));
    document.getElementById('tally').textContent = passed.size ? `${passed.size} of 52 passed` : 'Pass a week and its pin lights up.';
  };
  document.querySelectorAll('input[data-n]').forEach(box => {
    const n = +box.dataset.n;
    box.checked = passed.has(n);
    box.addEventListener('change', () => {
      box.checked ? passed.add(n) : passed.delete(n);
      try { localStorage.setItem(KEY, JSON.stringify([...passed])); } catch (e) { /* not kept */ }
      show();
    });
  });
  show();

  const links = {};
  document.querySelectorAll('.pins a').forEach(a => { links[a.dataset.wk] = a; });
  const watch = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    document.querySelectorAll('.pins a.here').forEach(a => a.classList.remove('here'));
    links[e.target.dataset.wk].classList.add('here');
  }), { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('article').forEach(a => watch.observe(a));
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}
