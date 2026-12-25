// Diagram renderers. Each takes a small data object and returns HTML.
// One colour rule runs through the whole book and says WHERE a thing happens:
//   c = in the cloud (the model), p = on the Pi (your code), w = on the wire or in the world, r = refused or dangerous, n = neutral.
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // «x» in any text becomes <code>x</code>
  const rich = s => esc(s).replace(/«([^»]*)»/g, '<code>$1</code>');
  const r1 = n => Math.round(n * 10) / 10;
  const plain = s => String(s).replace(/[«»]/g, '');
  const svg = (w, h, body, label) =>
    `<div class="scroll"><svg class="viz" viewBox="0 0 ${w} ${h}" style="width:${w}px" role="img" aria-label="${esc(plain(label || 'diagram'))}">${body}</svg></div>`;
  const T = (x, y, s, cls = '', a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" class="${cls}">${esc(s)}</text>`;
  const L = (x1, y1, x2, y2, cls, extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${cls}" ${extra}/>`;
  const head = (x, y, ang, k) => `<path d="M0 0L-9 -4.5L-9 4.5Z" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)})" class="f-${k}"/>`;

  // steps in a row, wrapping: v.steps = [[label, small text, kind]]
  const flow = v => `<ol class="flow${v.key ? ' key' : ''}">${v.steps.map(s => `<li class="k-${s[2] || 'n'}"><b>${rich(s[0])}</b>${s[1] ? `<small>${rich(s[1])}</small>` : ''}</li>`).join('')}</ol>`;

  // who says what to whom, top to bottom: v.lanes = [[name, kind]], v.msgs = [[from, to, text, dashed]]
  function seq(v) {
    const n = v.lanes.length, W = 520, gap = W / n, X = i => gap * (i + .5), top = 40, rh = 38, H = top + v.msgs.length * rh + 10;
    let b = '';
    v.lanes.forEach((l, i) => {
      b += L(X(i), 28, X(i), H, 's-line') + `<rect x="${r1(X(i) - gap * .43)}" y="2" width="${r1(gap * .86)}" height="26" rx="4" class="f-${l[1]}"/>` + T(X(i), 20, l[0], 't-on');
    });
    v.msgs.forEach((m, i) => {
      const y = top + i * rh + 20, a = X(m[0]), z = X(m[1]), k = v.lanes[m[0]][1];
      if (m[0] === m[1]) {
        const last = m[0] === n - 1;
        b += `<circle cx="${r1(a)}" cy="${y}" r="5" class="f-${k}"/>` + T(last ? a - 11 : a + 11, y + 4, m[2], 't-ink', last ? 'end' : 'start');
      } else {
        const d = z > a ? 1 : -1;
        b += L(a, y, z - d * 8, y, 's-' + k, m[3] ? 'stroke-dasharray="5 4"' : '') + head(z, y, d > 0 ? 0 : 180, k) + T((a + z) / 2, y - 7, m[2], 't-ink');
      }
    });
    return svg(W, H, b, v.cap);
  }

  // the 40-pin header seen from above, USB ports at the bottom: v.on = {physical pin: [label, kind]}, v.rows = how many rows to draw
  const PIN = { 1: '3V3', 2: '5V', 4: '5V', 6: 'GND', 9: 'GND', 14: 'GND', 17: '3V3', 20: 'GND', 25: 'GND', 30: 'GND', 34: 'GND', 39: 'GND', 27: 'ID', 28: 'ID',
    3: '2', 5: '3', 7: '4', 8: '14', 10: '15', 11: '17', 12: '18', 13: '27', 15: '22', 16: '23', 18: '24', 19: '10', 21: '9', 22: '25', 23: '11', 24: '8', 26: '7',
    29: '5', 31: '6', 32: '12', 33: '13', 35: '19', 36: '16', 37: '26', 38: '20', 40: '21' };
  const pinName = p => /^\d+$/.test(PIN[p]) ? 'GPIO' + PIN[p] : PIN[p];
  function pins(v) {
    const rows = v.rows || 20, rh = 23, W = 460, H = rows * rh + 8, mid = W / 2;
    let b = `<rect x="${mid - 26}" y="2" width="52" height="${H - 4}" rx="4" class="f-board"/>`;
    for (let p = 1; p <= rows * 2; p++) {
      const left = p % 2 === 1, y = 4 + Math.floor((p - 1) / 2) * rh + rh / 2, x = mid + (left ? -12 : 12), on = v.on[p], s = left ? -1 : 1, a = left ? 'end' : 'start';
      b += p === 1 ? `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" class="${on ? 'f-' + on[1] : 'f-pad'} s-gold"/>` : `<circle cx="${x}" cy="${y}" r="8" class="${on ? 'f-' + on[1] : 'f-pad'} s-gold"/>`;
      b += T(x, y + 3.6, p, on ? 't-on t-s' : 't-pad t-s');
      if (on) b += L(mid + s * 26, y, mid + s * 40, y, 's-' + on[1]);
      b += T(mid + s * (on ? 45 : 34), y + 4, pinName(p) + (on ? '  ' + on[0] : ''), on ? 't-ink t-b' : '', a);
    }
    return svg(W, H, b, v.cap || 'Raspberry Pi pin header');
  }

  // wiring list drawn as wires: v.part = name, v.wires = [[pi pin, part pin, kind, note]]
  function wires(v) {
    const rh = 34, W = 470, H = v.wires.length * rh + 30;
    let b = `<rect x="1" y="1" width="150" height="${H - 2}" rx="6" class="f-board"/>` + T(76, 19, 'Raspberry Pi', 't-on') +
      `<rect x="318" y="1" width="151" height="${H - 2}" rx="6" class="f-sheet s-ink"/>` + T(393, 19, v.part, 't-ink t-b');
    v.wires.forEach((w, i) => {
      const y = 42 + i * rh;
      b += L(140, y, 329, y, 's-' + w[2], 'style="stroke-width:3"') + `<circle cx="140" cy="${y}" r="5" class="f-gold"/><circle cx="329" cy="${y}" r="5" class="f-gold"/>`;
      b += T(129, y + 4, typeof w[0] === 'number' ? `${pinName(w[0])}, pin ${w[0]}` : w[0], 't-on', 'end') + T(340, y + 4, w[1], 't-ink', 'start');
      if (w[3]) b += T(234, y - 7, w[3], 't-ink t-s');
    });
    return svg(W, H, b, v.cap);
  }

  // signals over time: v.lanes = [[name, '0011…', kind]], v.marks = [[step, text]]
  function wave(v) {
    const left = 128, GW = 380, n = v.lanes[0][1].length, cw = GW / n, rh = 46, top = v.marks ? 24 : 6, H = top + v.lanes.length * rh + 4;
    let b = '';
    (v.marks || []).forEach(m => { const x = left + m[0] * cw; b += L(x, 18, x, H, 's-line', 'stroke-dasharray="3 3"') + T(x, 12, m[1], 't-s', m[2] || 'middle'); });
    v.lanes.forEach((l, i) => {
      const y1 = top + i * rh + 34, y0 = y1 - 25; let d = '', prev = null;
      [...l[1]].forEach((c, j) => { const y = c === '1' ? y0 : y1, x = left + j * cw; d += prev === null ? `M${r1(x)} ${y}` : c !== prev ? `L${r1(x)} ${y}` : ''; d += `L${r1(x + cw)} ${y}`; prev = c; });
      b += T(left - 10, y1 - 8, l[0], 't-ink', 'end') + `<path d="${d}" class="f-none s-${l[2]}" style="stroke-width:2.5"/>`;
    });
    return svg(left + GW + 6, H, b, v.cap);
  }

  // line chart: v.x/y = [min,max], v.xl/yl labels, v.lines = [[name, [[x,y]…], kind, dashed]], v.bands = [[y0,y1,kind,text]], v.dots
  function plot(v) {
    const W = 480, H = 230, l = 48, r = 14, t = 26, bt = 36, X = x => l + (x - v.x[0]) / (v.x[1] - v.x[0]) * (W - l - r), Y = y => H - bt - (y - v.y[0]) / (v.y[1] - v.y[0]) * (H - bt - t);
    let b = '';
    (v.bands || []).forEach(q => { b += `<rect x="${l}" y="${r1(Y(q[1]))}" width="${W - l - r}" height="${r1(Y(q[0]) - Y(q[1]))}" class="f-${q[2]}s"/>` + T(W - r - 6, Y(q[1]) + 14, q[3], 't-ink t-s', 'end'); });
    (v.yt || v.y).forEach(y => { b += L(l, Y(y), W - r, Y(y), 's-line') + T(l - 7, Y(y) + 4, y, 't-s', 'end'); });
    (v.xt || v.x).forEach(x => { b += T(X(x), H - bt + 16, x, 't-s'); });
    b += T(l, 14, v.yl, 't-s', 'start') + T(W - r, H - 5, v.xl, 't-s', 'end');
    v.lines.forEach(s => {
      b += `<path d="M${s[1].map(p => r1(X(p[0])) + ' ' + r1(Y(p[1]))).join('L')}" class="f-none s-${s[2]}" style="stroke-width:2.5" ${s[3] ? 'stroke-dasharray="6 5"' : ''}/>`;
      if (s[0]) { const at = s[4] || [s[1][s[1].length - 1][0], s[1][s[1].length - 1][1]]; b += T(X(at[0]), Y(at[1]) - 8, s[0], 't-ink t-b t-s', at[2] || 'end'); }
    });
    (v.dots || []).forEach(d => { b += `<circle cx="${r1(X(d[0]))}" cy="${r1(Y(d[1]))}" r="5.5" class="f-${d[2]}"/>` + (d[3] ? T(X(d[0]), Y(d[1]) - 11, d[3], 't-ink t-s', d[4] || 'middle') : ''); });
    return svg(W, H, b, v.cap);
  }

  // horizontal bars: v.rows = [[label, value, shown text, kind]], v.max, v.limit = [value, text]
  function bars(v) {
    const max = v.max || Math.max(...v.rows.map(r => r[1]));
    return `<div class="bars">${v.rows.map(r => `<div><span>${rich(r[0])}</span><i><u class="b-${r[3]}" style="width:${Math.max(1, r[1] / max * 100)}%"></u>${v.limit ? `<em style="left:${v.limit[0] / max * 100}%"></em>` : ''}</i><b>${esc(r[2])}</b></div>`).join('')}${v.limit ? `<p>The line marks ${esc(v.limit[1])}.</p>` : ''}</div>`;
  }

  // one bar cut into parts: v.parts = [[label, size, kind, text]]
  const split = v => `<div class="split">${v.parts.map(p => `<div class="b-${p[2]}" style="flex:${p[1]} 1 0"><b>${rich(p[0])}</b>${p[3] ? `<small>${rich(p[3])}</small>` : ''}</div>`).join('')}</div>`;

  // shells inside shells, outermost first: v.shells = [[label, text, kind]]
  function nest(v) {
    return v.shells.slice().reverse().reduce((inner, s) => `<div class="shell k-${s[2]}"><b>${rich(s[0])}</b>${s[1] ? `<small>${rich(s[1])}</small>` : ''}${inner}</div>`, '');
  }

  // table where the cell colour carries meaning: v.head = [], v.rows = [[label, [text, kind]…]]
  const grid = v => `<div class="scroll"><table class="grid"><thead><tr>${v.head.map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${v.rows.map(r => `<tr><th>${rich(r[0])}</th>${r.slice(1).map(c => Array.isArray(c) ? `<td class="k-${c[1]}">${rich(c[0])}</td>` : `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  // states and moves: v.nodes = [[x, y, label, kind]], v.edges = [[from, to, text, bend]]
  function state(v) {
    const W = 500, H = v.h || 210, hw = 58, hh = 21; let b = '';
    v.edges.forEach(e => {
      const a = v.nodes[e[0]], z = v.nodes[e[1]], bend = e[3] === undefined ? 0 : e[3], dx = z[0] - a[0], dy = z[1] - a[1], len = Math.hypot(dx, dy) || 1;
      const cx = (a[0] + z[0]) / 2 - dy / len * bend, cy = (a[1] + z[1]) / 2 + dx / len * bend;
      const edge = (n, tx, ty) => { const ux = tx - n[0], uy = ty - n[1], k = Math.min(hw / Math.abs(ux || 1e-6), hh / Math.abs(uy || 1e-6)); return [n[0] + ux * k, n[1] + uy * k]; };
      const s = edge(a, cx, cy), q = edge(z, cx, cy), ang = Math.atan2(q[1] - cy, q[0] - cx) * 180 / Math.PI;
      b += `<path d="M${r1(s[0])} ${r1(s[1])}Q${r1(cx)} ${r1(cy)} ${r1(q[0])} ${r1(q[1])}" class="f-none s-muted" style="stroke-width:1.6"/>` + head(q[0], q[1], ang, 'muted');
      const mx = (s[0] + 2 * cx + q[0]) / 4, my = (s[1] + 2 * cy + q[1]) / 4, up = Math.abs(dy) > Math.abs(dx);
      b += up ? T(mx + (bend * dy > 0 ? -7 : 7), my + 4, e[2], 't-ink t-s halo', bend * dy > 0 ? 'end' : 'start') : T(mx, my + (bend * dx < 0 || !bend ? -6 : 15), e[2], 't-ink t-s halo');
    });
    v.nodes.forEach(n => { b += `<rect x="${n[0] - hw}" y="${n[1] - hh}" width="${hw * 2}" height="${hh * 2}" rx="21" class="f-${n[3]}"/>` + T(n[0], n[1] + 4.5, n[2], 't-on'); });
    return svg(W, H, b, v.cap);
  }

  // two frames and their difference
  function frames(v) {
    const n = 12, c = 11, gap = 26, names = ['Frame 1', 'Frame 2', 'What changed'], sz = n * c;
    const blob = (x, y, ox) => { const d = Math.hypot(x - ox, y - 6); return d < 2.7; };
    let b = '';
    names.forEach((nm, f) => {
      const ox = f * (sz + gap) + 2;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const a = blob(x, y, 3.5), z = blob(x, y, 7.5), on = f === 0 ? a : f === 1 ? z : a !== z, ground = f < 2 && y > 8;
        b += `<rect x="${ox + x * c}" y="${22 + y * c}" width="${c - 1}" height="${c - 1}" class="${on ? (f === 2 ? 'f-p' : 'f-w') : ground ? 'f-line' : 'f-tint'}"/>`;
      }
      b += T(ox + sz / 2, 14, nm, 't-ink');
    });
    return svg(3 * sz + 2 * gap + 4, 24 + sz, b, v.cap);
  }

  const code = v => `<pre><code>${esc(v.text)}</code></pre>`;

  // the board itself, a Raspberry Pi 3 Model B+ seen from above; parts link to the phase that uses them
  function board() {
    const S = 10, m = (x, y, w, h, cls, rx = 0, extra = '') => `<rect x="${r1(x * S)}" y="${r1(y * S)}" width="${r1(w * S)}" height="${r1(h * S)}" rx="${rx}" class="${cls}" ${extra}/>`;
    let b = m(0.4, 0.9, 85, 56, 'bd-shadow', 30) + m(0, 0, 85, 56, 'bd-pcb', 30);
    // a few traces, so the green reads as a circuit board
    [[8, 8.5, 26, 20], [40, 9, 36, 22], [44, 30, 56, 20], [46, 34, 60, 34], [26, 34, 14, 44], [30, 38, 30, 44], [22, 28, 9, 28], [44, 38, 50, 44], [48, 9, 48, 17], [14, 34, 14, 47]].forEach(t => {
      for (let i = 0; i < 4; i++) { const o = i * .7, midx = t[2] - Math.sign(t[2] - t[0]) * Math.min(Math.abs(t[3] - t[1]), Math.abs(t[2] - t[0])); b += `<path d="M${r1((t[0] + o) * S)} ${r1((t[1] + (t[1] === t[3] ? o : 0)) * S)}L${r1((midx + o) * S)} ${r1((t[1] + (t[1] === t[3] ? o : 0)) * S)}L${r1((t[2] + o) * S)} ${r1((t[3] + (t[1] === t[3] ? o : 0)) * S)}" class="bd-trace"/>`; }
    });
    [[3.5, 3.5], [61.5, 3.5], [3.5, 52.5], [61.5, 52.5]].forEach(h => { b += `<circle cx="${h[0] * S}" cy="${h[1] * S}" r="28" class="bd-gold"/><circle cx="${h[0] * S}" cy="${h[1] * S}" r="15" class="bd-hole"/>`; });
    // header
    b += m(7.1, 1, 50.8, 5, 'bd-black', 3);
    for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) b += m(7.1 + 2.54 * i + .85, 1.45 + 2.54 * j, .85, .85, 'bd-pin');
    // PoE pins, wireless can, processor, memory-side parts, network chip
    b += m(59, 7.6, 5, 5, 'bd-black', 3); [[60, 8.6], [62.2, 8.6], [60, 10.8], [62.2, 10.8]].forEach(q => { b += m(q[0], q[1], .85, .85, 'bd-pin'); });
    b += m(8, 9.5, 12, 10, 'bd-can', 5) + m(8.7, 10.2, 10.6, 8.6, 'bd-can2', 4);
    b += m(24.5, 18, 15.5, 15.5, 'bd-chip', 4) + m(26, 19.5, 12.5, 12.5, 'bd-can', 8) + m(26.9, 20.4, 10.7, 10.7, 'bd-can2', 6);
    b += m(50, 22, 9, 9, 'bd-chip', 4) + m(16, 38, 5, 5, 'bd-chip', 3);
    [[22, 13], [30, 13], [36, 13], [44, 14], [23, 37], [36, 37], [40, 46], [22, 46], [52, 14], [54, 36], [43, 25], [43, 28], [20, 24], [20, 27]].forEach(q => { b += m(q[0], q[1], 1.9, 1, 'bd-smd', 1); });
    // display and camera ribbon sockets
    b += m(1.8, 17, 3, 22, 'bd-ribbon', 3) + m(1.8, 17, 1.1, 22, 'bd-black', 2) + m(43.5, 33.5, 3, 21, 'bd-ribbon', 3) + m(43.5, 33.5, 1.1, 21, 'bd-black', 2);
    // bottom edge: power, HDMI, audio
    b += m(6.6, 50.5, 8, 6.4, 'bd-metal', 4) + m(24.5, 45.6, 15, 11.4, 'bd-metal', 4) + m(50.5, 44, 6.5, 12, 'bd-black', 4) + m(51.7, 56, 4.1, 2.4, 'bd-black', 6);
    // right edge: two USB pairs and the network socket
    [[21.5], [39.5]].forEach((q, i) => { const y = [2.4, 20.4][i]; b += m(69.5, y, 17.5, 14.6, 'bd-metal', 4) + m(85.4, y + 1.3, 1.6, 5.2, 'bd-black', 2) + m(85.4, y + 8, 1.6, 5.2, 'bd-black', 2) + m(71, y + 1.6, 12.5, .5, 'bd-edge') + m(71, y + 12.4, 12.5, .5, 'bd-edge'); });
    b += m(65.5, 38.4, 21.5, 15.8, 'bd-metal', 4) + m(67, 40, 17, .5, 'bd-edge') + m(67, 52, 17, .5, 'bd-edge');
    const tag = (x, y, a, big, small, href) => `<a href="${href}" class="bd-tag"><text x="${x * S}" y="${y * S}" text-anchor="${a}"><tspan class="bd-big">${big}</tspan><tspan x="${x * S}" dy="21" class="bd-small">${small}</tspan></text></a>`;
    b += tag(32.4, 9.8, 'middle', 'Pins', 'senses and hands, weeks 19 to 26', '#week-19');
    b += tag(14, 23, 'middle', 'Wi-Fi', 'first word with the', '#week-02') + `<text x="140" y="271" text-anchor="middle" class="bd-small">model, week 2</text>`;
    b += tag(32.3, 36.6, 'middle', 'Processor', 'a small mind, weeks 40 to 45', '#week-40');
    b += tag(78, 8.6, 'middle', 'USB', 'eyes and ears', '#week-27') + tag(78, 26.6, 'middle', 'USB', 'weeks 27 to 33', '#week-27');
    b += tag(76, 45.8, 'middle', 'Network', 'the house, week 34 on', '#week-34');
    b += tag(32, 51, 'middle', 'HDMI', 'never used', '#how-to') + tag(10.6, 47.2, 'middle', 'Power', 'pulled in week 4', '#week-04') + tag(53.8, 40.6, 'middle', 'Audio', 'it speaks, week 32', '#week-32');
    return `<svg class="board" viewBox="-6 -6 890 602" role="group" aria-label="A Raspberry Pi 3 Model B+ from above. Each part links to the weeks that use it.">${b}</svg>`;
  }

  const kinds = { flow, seq, pins, wires, wave, plot, bars, split, nest, grid, state, frames, code, board };
  window.esc = esc; window.rich = rich;
  window.drawViz = v => {
    if (!kinds[v.k]) throw new Error('unknown diagram ' + v.k);
    return `<figure>${v.title ? `<p class="ft">${rich(v.title)}</p>` : ''}${kinds[v.k](v)}${v.cap ? `<figcaption>${rich(v.cap)}</figcaption>` : ''}</figure>`;
  };
})();
