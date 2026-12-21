// Builds the book: contents rail, cover, how-to page, then one sheet per week from window.WEEKS.
window.PHASES = [
  { name: 'Hands and signal', short: 'Hands', from: 1, to: 2, rule: 'One piano sound and one drum kit. Nothing else.', exit: 'Record 16 bars of keys and 16 bars of pads to a metronome, unquantized, without stopping.' },
  { name: 'Rhythm', short: 'Rhythm', from: 3, to: 8, rule: 'Pads only. Quantize off. No note repeat.', exit: 'Play a 2-minute beat live at 90 BPM with a fill every 8 bars, and it holds time.' },
  { name: 'Harmony and melody', short: 'Harmony', from: 9, to: 16, rule: 'Keys only. No scale lock, no chord mode, no drawing notes with the mouse.', exit: 'Play I–V–vi–IV and ii–V–I in 6 keys with inversions. Sing a melody, then find it on the keys in under a minute.' },
  { name: 'Sound design', short: 'Sound design', from: 17, to: 24, rule: 'Every patch starts from an init patch. Zero presets.', exit: 'Build a bass, a pad, a lead and a kick from scratch in 30 minutes, and explain each setting.' },
  { name: 'Arrangement', short: 'Arrangement', from: 25, to: 32, rule: 'Eight tracks at most. Finish one track every week.', exit: 'Eight finished tracks, each with an intro, a build, a peak and an ending.' },
  { name: 'Mixing', short: 'Mixing', from: 33, to: 42, rule: 'Stock plugins only. Mix at low volume.', exit: 'A mix that holds up on headphones, a phone speaker and a car, checked against a reference track.' },
  { name: 'Your voice', short: 'Your voice', from: 43, to: 52, rule: 'You may break any earlier rule, as long as you can say why.', exit: 'A 4-track EP, released publicly.' }
];
(function () {
  const esc = window.escHtml, D = window.drawViz, P = window.PHASES, WEEKS = window.WEEKS.sort((a, b) => a.n - b.n);
  const pad2 = n => String(n).padStart(2, '0'), id = n => 'week-' + pad2(n);
  const phaseOf = n => P.findIndex(p => n >= p.from && n <= p.to);

  // contents rail
  let rail = `<p class="rail-title">The hard way</p><p class="rail-sub">52 weeks on the MPK mini</p>
    <a class="front" href="#cover">Cover</a><a class="front" href="#how-to">How to use this book</a>`;
  P.forEach((p, i) => {
    rail += `<div class="ph"><p class="ph-name"><span>${i}</span>${esc(p.name)}</p><div class="wks">`;
    for (let n = p.from; n <= p.to; n++) rail += `<a href="#${id(n)}" data-wk="${n}" aria-label="Week ${n}">${pad2(n)}</a>`;
    rail += '</div></div>';
  });
  document.getElementById('rail').innerHTML = rail;

  // cover
  let html = `<section class="sheet cover" id="cover">
    <p class="eyebrow"><b>A 52-week workbook</b> · Akai MPK mini · 25 keys · 8 pads</p>
    <h1>The <em>hard</em> way</h1>
    <div class="cover-grid">
      <div>
        <p class="lede">Music production from zero, played in by hand. One page a week. No loop packs, no presets, no scale lock, no feed deciding what you learn next.</p>
        ${D({ k: 'mpk' })}
      </div>
      <ul class="facts">
        <li><b>The deal</b>One hour a day, six days a week, for a year.</li>
        <li><b>Each page</b>One idea, drawn. Five exercises. One piece to make. One thing to explain back. One test to pass.</li>
        <li><b>The rule</b>If software can make the musical decision for you, it is switched off until you can make it yourself.</li>
        <li><b>The end</b>A 4-track EP that sounds like you, released in week 52.</li>
      </ul>
    </div>
    ${D({ k: 'road', title: 'The year', cap: 'Seven phases. You move to the next one when you pass the exit test, not when the calendar says so.' })}
    <div class="pageline"><span>MPK mini production workbook</span><a href="#how-to">How to use this book ↓</a></div>
  </section>`;

  // how-to
  html += `<section class="sheet" id="how-to">
    <div class="wk-head"><div><span class="wk-word">Read first</span><span class="wk-num">00</span></div>
      <div><h2>How to use this book</h2><p class="goal">Every week has the same shape, so the only thing that changes is the skill.</p></div></div>
    <div class="cols">
      <div>
        <div class="block"><h3>The daily hour</h3>
          <div class="hour">
            <div style="flex:10"><b>10 min</b>Hands. Timing on pads or scales on keys.</div>
            <div style="flex:10"><b>10 min</b>Ears. Sing it, find it, transcribe a bar.</div>
            <div class="main" style="flex:30"><b>30 min</b>The page. One or two of this week's exercises, slowly and to a click.</div>
            <div style="flex:10"><b>10 min</b>Make. Add to this week's piece.</div>
          </div>
        </div>
        <div class="block"><h3>Reading the rhythm grids</h3>
          ${D({ k: 'grid', count: '16', rows: [['Hat', '9.5.9.5.9.5.9.5.'], ['Snare', '....X..o....X...'], ['Kick', 'x.....x.x.......']], cap: 'One bar of sixteen steps, read left to right. A taller, darker block is a harder hit. Count the top line out loud.' })}
        </div>
        <div class="block"><h3>Reading the keyboards</h3>
          ${D({ k: 'keys', root: [0], on: [4, 7], names: true, cap: 'All 25 keys, low C on the left. Red is the root or the note to start from. Blue is everything else you play.' })}
        </div>
      </div>
      <div>
        <div class="block"><h3>Your pad layout for the year</h3>
          ${D({ k: 'pads', lab: ['Kick', 'Snare', 'Closed hat', 'Open hat', 'Clap', 'Rim', 'Tom', 'Crash'], on: [1, 2], cap: 'Assign this once in your DAW on bank A and never move it. Kick and snare sit under your two index fingers.' })}
        </div>
        <div class="block"><h3>House rules</h3>
          <ul class="rules">
            <li><b>Play it before you draw it.</b> The first version always comes from your hands.</li>
            <li><b>Look things up, do not browse.</b> Search for the one thing you are stuck on, then close the tab.</li>
            <li><b>Finish every week's piece.</b> Export it with the week number in the file name and keep it.</li>
            <li><b>No new gear or plugins for six months.</b></li>
            <li><b>Repeat a page</b> if you do not pass it. The book is 52 pages, not 52 calendar weeks.</li>
          </ul>
        </div>
        <div class="block"><h3>The five-line log, every sixth day</h3>
          <ol class="log"><li>What I made.</li><li>What I could not do.</li><li>What I learned, explained as if teaching it.</li><li>What I will drill next week because of line 2.</li><li>One track I listened to closely, and what I noticed.</li></ol>
        </div>
      </div>
    </div>
    <div class="pageline"><span>How to use this book</span><a href="#${id(1)}">Week 01 ↓</a></div>
  </section>`;

  // weeks
  WEEKS.forEach(w => {
    const pi = phaseOf(w.n), p = P[pi];
    html += `<article class="sheet" id="${id(w.n)}" data-wk="${w.n}">
      <div class="wk-head"><div><span class="wk-word">Week</span><span class="wk-num">${pad2(w.n)}</span></div>
        <div><p class="eyebrow"><b>Phase ${pi}</b> · ${esc(p.name)} · week ${w.n - p.from + 1} of ${p.to - p.from + 1}</p><h2>${esc(w.t)}</h2><p class="goal">${esc(w.goal)}</p></div></div>
      ${w.n === p.from ? `<div class="phase-band"><div><b>Phase ${pi} starts here</b>${esc(p.name)}, weeks ${p.from} to ${p.to}</div><div><b>The constraint</b>${esc(p.rule)}</div><div><b>Exit test</b>${esc(p.exit)}</div></div>` : ''}
      <div class="cols">
        <section><h3>The idea</h3><p class="idea">${esc(w.idea)}</p>${w.v.map(D).join('')}</section>
        <section><h3>Exercises</h3><ol class="ex">${w.ex.map(e => `<li><p><b>${esc(e[0])}.</b> ${esc(e[1])}</p></li>`).join('')}</ol></section>
      </div>
      <div class="foot">
        <div class="box"><b>Make this week</b>${esc(w.make)}</div>
        <div class="box"><b>Teach it back</b>${esc(w.teach)}</div>
        <div class="box pass"><b>You pass when</b>${esc(w.pass)}</div>
      </div>
      <div class="pageline"><span>Week ${pad2(w.n)} · ${esc(p.name)}</span><span>${w.n < 52 ? `<a href="#${id(w.n + 1)}">Week ${pad2(w.n + 1)} ↓</a>` : '<a href="#cover">Back to the cover ↑</a>'}</span></div>
    </article>`;
  });
  document.getElementById('pages').innerHTML = html;

  // mark the week in view on the rail
  if ('IntersectionObserver' in window) {
    const links = {}; document.querySelectorAll('.wks a').forEach(a => links[a.dataset.wk] = a);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      document.querySelectorAll('.wks a.here').forEach(a => a.classList.remove('here'));
      const a = links[e.target.dataset.wk]; if (a) a.classList.add('here');
    }), { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('article.sheet').forEach(s => io.observe(s));
  }
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
