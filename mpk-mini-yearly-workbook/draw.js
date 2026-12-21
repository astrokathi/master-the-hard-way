// Diagram renderers. Each takes a small data object and returns an SVG (or HTML) string.
// Colours come from the page's CSS tokens through classes, so both themes work.
(function () {
  const NOTE = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svg = (w, h, body, label) =>
    `<div class="vizwrap"><svg class="viz" viewBox="0 0 ${w} ${h}" style="min-width:${Math.min(w, 300)}px;max-width:${Math.round(w * 1.2)}px" role="img" aria-label="${esc(label || 'diagram')}">${body}</svg></div>`;
  const T = (x, y, s, cls = '', anchor = 'middle', size) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}"${size ? ` style="font-size:${size}px"` : ''}>${esc(s)}</text>`;
  const r1 = n => Math.round(n * 10) / 10;
  const logx = (f, x0, w) => x0 + w * (Math.log10(f / 20) / 3); // 20 Hz .. 20 kHz

  // --- 25-key keyboard, C to C ------------------------------------------------
  // v.on: key indexes 0..24, v.root: indexes drawn in red, v.lab: {index: text}, v.names: label lit keys with note names
  function keys(v) {
    const W = 36, H = 118, on = new Set(v.on || []), root = new Set(v.root || []), lab = v.lab || {};
    const wIdx = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 }, bLeft = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };
    let whites = '', blacks = '', marks = '';
    for (let i = 0; i < 25; i++) {
      const o = Math.floor(i / 12), pc = i % 12, lit = on.has(i) || root.has(i);
      const text = lab[i] !== undefined ? lab[i] : (v.names && lit ? NOTE[pc] : '');
      const fill = root.has(i) ? 'f-acc' : 'f-acc2';
      if (pc in wIdx) {
        const x = (o * 7 + wIdx[pc]) * W;
        whites += `<rect x="${x + .75}" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="3" class="${lit ? (root.has(i) ? 'f-accs' : 'f-acc2s') : 'f-sheet'} s-ink" stroke-width="1.2"/>`;
        if (lit) marks += `<circle cx="${x + W / 2}" cy="${H - 20}" r="12" class="${fill}"/>`;
        if (text) marks += T(x + W / 2, H - 16.5, text, lit ? 't-on' : 't-ink', 'middle', text.length > 2 ? 8.5 : 10.5);
      } else {
        const x = (o * 7 + bLeft[pc] + 1) * W - 11;
        blacks += `<rect x="${x}" y=".75" width="22" height="72" rx="2.5" class="${lit ? fill : 'f-ink'}"/>`;
        if (lit) blacks += `<rect x="${x}" y=".75" width="22" height="72" rx="2.5" class="f-none s-ink" stroke-width="1.2"/>`;
        if (text) blacks += T(x + 11, 60, text, 't-on', 'middle', text.length > 2 ? 7.5 : 9.5);
      }
    }
    return svg(15 * W, H, whites + blacks + marks, v.cap || 'keyboard diagram');
  }

  // --- 8 pads, pads 5-8 on top, 1-4 below -------------------------------------
  function pads(v) {
    const pw = 104, ph = 66, g = 10, on = new Set(v.on || []), lab = v.lab || [];
    let b = '';
    for (let p = 1; p <= 8; p++) {
      const col = (p - 1) % 4, row = p > 4 ? 0 : 1, x = col * (pw + g), y = row * (ph + g), lit = on.has(p);
      b += `<rect x="${x + 1}" y="${y + 1}" width="${pw - 2}" height="${ph - 2}" rx="7" class="${lit ? 'f-acc' : 'f-tint'} s-ink" stroke-width="1.3"/>`;
      b += T(x + 10, y + 17, 'PAD ' + p, lit ? 't-on' : '', 'start', 9);
      if (lab[p - 1]) b += T(x + pw / 2, y + 44, lab[p - 1], lit ? 't-on' : 't-ink', 'middle', 12.5);
    }
    return svg(4 * pw + 3 * g, 2 * ph + g, b, v.cap || 'pad layout');
  }

  // --- step grid ---------------------------------------------------------------
  // v.rows: [name, pattern, swing?]; pattern chars: x hit, X accent, o ghost, 1-9 velocity, . rest
  // v.count: '4' | '8' | '16' | 'trip'
  function grid(v) {
    const n = v.rows[0][1].length, beat = v.count === 'trip' ? 3 : 4, left = 74, GW = 480, cw = GW / n, rh = 26;
    const top = v.count ? 18 : 2;
    let b = '';
    if (v.count) {
      const syl = v.count === 'trip' ? ['', 'trip', 'let'] : ['', 'e', '&', 'a'];
      for (let i = 0; i < n; i++) {
        const k = i % beat, num = (Math.floor(i / beat) % 4) + 1;
        let s = '';
        if (k === 0) s = String(num);
        else if (v.count === '16' || v.count === 'trip') s = syl[k];
        else if (v.count === '8' && k === 2) s = '&';
        if (s) b += T(left + i * cw + cw / 2, 11, s, k === 0 ? 't-ink' : '', 'middle', n > 16 ? 8 : 10);
      }
    }
    v.rows.forEach((row, ri) => {
      const y = top + ri * rh, pat = row[1], sw = row[2] || 0;
      b += T(left - 8, y + rh / 2 + 3.5, row[0], 't-ink', 'end', 10.5);
      for (let i = 0; i < n; i++) {
        const shade = Math.floor(i / beat) % 2 === 0;
        b += `<rect x="${r1(left + i * cw + .75)}" y="${y + 1.5}" width="${r1(cw - 1.5)}" height="${rh - 3}" rx="2" class="${shade ? 'f-tint' : 'f-line'}" ${shade ? '' : 'opacity=".55"'}/>`;
      }
      for (let i = 0; i < n; i++) {
        const c = pat[i];
        if (!c || c === '.') continue;
        const vel = c === 'x' ? 7 : c === 'X' ? 9 : c === 'o' ? 3 : +c;
        const h = Math.max(4, (rh - 5) * vel / 9), dx = sw && i % 2 === 1 ? (sw - .5) * 2 * cw : 0;
        b += `<rect x="${r1(left + i * cw + 2.5 + dx)}" y="${r1(y + rh - 2.5 - h)}" width="${r1(cw - 5)}" height="${r1(h)}" rx="2" class="f-acc" opacity="${r1(.4 + .6 * vel / 9)}"/>`;
      }
    });
    const hgt = top + v.rows.length * rh + 2;
    for (let i = 0; i <= n; i += beat * 4) b += `<line x1="${left + i * cw}" y1="${top}" x2="${left + i * cw}" y2="${hgt - 2}" class="s-ink" stroke-width="1.4"/>`;
    return svg(left + GW + 2, hgt, b, v.cap || 'rhythm grid');
  }

  // --- piano roll --------------------------------------------------------------
  // v.notes: [pitch 0..24+, start step, length, red?]; v.steps; v.chords: [[step, name]]
  function roll(v) {
    const ps = v.notes.map(n => n[0]), lo = Math.min(...ps) - 1, hi = Math.max(...ps) + 1;
    const steps = v.steps || 16, left = 34, GW = 500, cw = GW / steps, rh = 10, top = v.chords ? 16 : 2;
    let b = '';
    for (let p = hi; p >= lo; p--) {
      const y = top + (hi - p) * rh, pc = ((p % 12) + 12) % 12, black = [1, 3, 6, 8, 10].includes(pc);
      b += `<rect x="${left}" y="${y}" width="${GW}" height="${rh}" class="${black ? 'f-line' : 'f-tint'}" ${black ? 'opacity=".6"' : ''}/>`;
      if (!black) b += T(left - 5, y + rh - 2, NOTE[pc], '', 'end', 8.5);
    }
    const H = top + (hi - lo + 1) * rh;
    for (let s = 0; s <= steps; s += 4) b += `<line x1="${r1(left + s * cw)}" y1="${top}" x2="${r1(left + s * cw)}" y2="${H}" class="${s % 16 === 0 ? 's-ink' : 's-muted'}" stroke-width="${s % 16 === 0 ? 1.3 : .5}" ${s % 16 === 0 ? '' : 'opacity=".5"'}/>`;
    v.notes.forEach(([p, s, l, red]) => {
      b += `<rect x="${r1(left + s * cw + 1)}" y="${top + (hi - p) * rh + 1}" width="${r1(l * cw - 2)}" height="${rh - 2}" rx="2" class="${red ? 'f-acc' : 'f-acc2'}"/>`;
    });
    (v.chords || []).forEach(([s, name]) => { b += T(left + s * cw + 3, 11, name, 't-ink', 'start', 10.5); });
    return svg(left + GW + 2, H + 2, b, v.cap || 'piano roll');
  }

  // --- ADSR envelopes ----------------------------------------------------------
  function env(v) {
    const items = v.items, cw = 250, H = 118;
    let b = '';
    items.forEach((it, i) => {
      const x0 = i * cw + 14, base = 86, topY = 18, seg = 62, hold = 44;
      const a = it.a * seg, d = it.d * seg, r = it.r * seg, sy = topY + (1 - it.s) * (base - topY);
      const pts = [[x0, base], [x0 + a, topY], [x0 + a + d, sy], [x0 + a + d + hold, sy], [x0 + a + d + hold + r, base]];
      b += `<line x1="${x0}" y1="${base}" x2="${x0 + cw - 30}" y2="${base}" class="s-line" stroke-width="1"/>`;
      b += `<polygon points="${pts.map(p => p.map(r1).join(',')).join(' ')}" class="f-acc2s"/>`;
      b += `<polyline points="${pts.map(p => p.map(r1).join(',')).join(' ')}" class="f-none s-acc2" stroke-width="2.2" stroke-linejoin="round"/>`;
      const mids = [x0 + a / 2, x0 + a + d / 2, x0 + a + d + hold / 2, x0 + a + d + hold + r / 2];
      ['A', 'D', 'S', 'R'].forEach((L, k) => { b += T(Math.max(mids[k], x0 + 4 + k * 9), base + 13, L, 't-ink', 'middle', 10); });
      b += T(x0, 11, it.name, 't-ink', 'start', 11);
      b += `<line x1="${r1(x0 + a + d + hold)}" y1="${topY - 4}" x2="${r1(x0 + a + d + hold)}" y2="${base}" class="s-muted dash" stroke-width=".8"/>`;
      b += T(x0 + a + d + hold, base + 26, 'key released', '', 'middle', 8.5);
    });
    return svg(items.length * cw, H, b, v.cap || 'envelope shapes');
  }

  // --- filter response ---------------------------------------------------------
  function filter(v) {
    const items = v.items, cw = 250, H = 126;
    let b = '';
    items.forEach((it, i) => {
      const x0 = i * cw + 10, w = cw - 34, y0 = 18, h = 78, Q = .7 + (it.res || 0) * 7;
      const yOf = db => y0 + h * (1 - (Math.max(-36, Math.min(18, db)) + 36) / 54);
      let pts = [];
      for (let k = 0; k <= 80; k++) {
        const f = 20 * Math.pow(1000, k / 80), r = f / it.fc, den = Math.sqrt((1 - r * r) ** 2 + (r / Q) ** 2);
        const mag = it.type === 'hp' ? r * r / den : it.type === 'bp' ? (r / Q) / den : 1 / den;
        pts.push([r1(logx(f, x0, w)), r1(yOf(20 * Math.log10(mag + 1e-6)))]);
      }
      b += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" class="f-tint"/>`;
      b += `<line x1="${x0}" y1="${yOf(0)}" x2="${x0 + w}" y2="${yOf(0)}" class="s-line" stroke-width="1"/>`;
      b += `<polygon points="${x0},${y0 + h} ${pts.map(p => p.join(',')).join(' ')} ${x0 + w},${y0 + h}" class="f-acc2s"/>`;
      b += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="f-none s-acc2" stroke-width="2.2"/>`;
      const cx = logx(it.fc, x0, w);
      b += `<line x1="${r1(cx)}" y1="${y0}" x2="${r1(cx)}" y2="${y0 + h}" class="s-acc dash" stroke-width="1.2"/>`;
      b += T(cx, y0 + h + 24, 'cutoff', 't-acc', 'middle', 9);
      [[100, '100'], [1000, '1k'], [10000, '10k']].forEach(([f, s]) => { b += T(logx(f, x0, w), y0 + h + 12, s, '', 'middle', 8.5); });
      b += T(x0, 11, it.name, 't-ink', 'start', 11);
    });
    return svg(items.length * cw, H, b, v.cap || 'filter curves');
  }

  // --- waveforms ---------------------------------------------------------------
  function wave(v) {
    const cw = 128, H = 92;
    let b = '';
    v.shapes.forEach((sh, i) => {
      const x0 = i * cw + 8, w = cw - 20, mid = 38, amp = 26;
      let pts = [], seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k <= 96; k++) {
        const t = (k / 96) * 2, ph = t % 1;
        let y = 0;
        if (sh === 'sine') y = Math.sin(2 * Math.PI * t);
        else if (sh === 'saw') y = 1 - 2 * ph;
        else if (sh === 'square') y = ph < .5 ? 1 : -1;
        else if (sh === 'triangle') y = ph < .25 ? 4 * ph : ph < .75 ? 2 - 4 * ph : 4 * ph - 4;
        else y = rnd() * 2 - 1;
        pts.push(r1(x0 + w * k / 96) + ',' + r1(mid - amp * y));
      }
      b += `<rect x="${x0}" y="6" width="${w}" height="64" rx="3" class="f-tint"/>`;
      b += `<line x1="${x0}" y1="${mid}" x2="${x0 + w}" y2="${mid}" class="s-line" stroke-width="1"/>`;
      b += `<polyline points="${pts.join(' ')}" class="f-none s-acc2" stroke-width="2" stroke-linejoin="round"/>`;
      b += T(x0 + w / 2, 85, sh, 't-ink', 'middle', 10.5);
    });
    return svg(v.shapes.length * cw, H, b, v.cap || 'waveforms');
  }

  // --- EQ curve ----------------------------------------------------------------
  // v.bands: {f, g, q, t: bell|hp|lp|ls|hs}; v.zones: show named frequency zones
  function eq(v) {
    const x0 = 30, w = 500, y0 = v.zones ? 22 : 8, h = 104, H = y0 + h + 18, R = 18;
    const yOf = db => y0 + h * (1 - (Math.max(-R, Math.min(R, db)) + R) / (2 * R));
    let b = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" class="f-tint"/>`;
    if (v.zones) {
      [[20, 60, 'sub'], [60, 250, 'bass'], [250, 500, 'low mid'], [500, 2000, 'mid'], [2000, 6000, 'presence'], [6000, 20000, 'air']].forEach(([a, z, name], i) => {
        if (i) b += `<line x1="${r1(logx(a, x0, w))}" y1="${y0 - 14}" x2="${r1(logx(a, x0, w))}" y2="${y0 + h}" class="s-muted dash" stroke-width=".7"/>`;
        b += T((logx(a, x0, w) + logx(z, x0, w)) / 2, y0 - 6, name, 't-ink', 'middle', 9.5);
      });
    }
    [-12, 0, 12].forEach(db => {
      b += `<line x1="${x0}" y1="${yOf(db)}" x2="${x0 + w}" y2="${yOf(db)}" class="s-line" stroke-width="${db ? .8 : 1.3}"/>`;
      b += T(x0 - 5, yOf(db) + 3, (db > 0 ? '+' : '') + db, '', 'end', 8.5);
    });
    [50, 100, 200, 500, 1000, 2000, 5000, 10000].forEach(f => { b += T(logx(f, x0, w), y0 + h + 12, f >= 1000 ? f / 1000 + 'k' : f, '', 'middle', 8.5); });
    const gain = f => (v.bands || []).reduce((s, bd) => {
      if (bd.t === 'hp') return s - 10 * Math.log10(1 + (bd.f / f) ** 4);
      if (bd.t === 'lp') return s - 10 * Math.log10(1 + (f / bd.f) ** 4);
      if (bd.t === 'ls') return s + bd.g / (1 + (f / bd.f) ** 2);
      if (bd.t === 'hs') return s + bd.g / (1 + (bd.f / f) ** 2);
      const wd = .6 / (bd.q || 1);
      return s + bd.g * Math.exp(-(Math.log2(f / bd.f) ** 2) / (2 * wd * wd));
    }, 0);
    if (v.bands) {
      const pts = [];
      for (let k = 0; k <= 120; k++) { const f = 20 * Math.pow(1000, k / 120); pts.push(r1(logx(f, x0, w)) + ',' + r1(yOf(gain(f)))); }
      b += `<polyline points="${pts.join(' ')}" class="f-none s-acc2" stroke-width="2.4"/>`;
      v.bands.forEach(bd => {
        const y = bd.t === 'hp' || bd.t === 'lp' ? yOf(-3) : yOf(gain(bd.f));
        b += `<circle cx="${r1(logx(bd.f, x0, w))}" cy="${r1(y)}" r="4.5" class="f-acc"/>`;
        if (bd.n) b += T(logx(bd.f, x0, w), y + (bd.g > 0 ? -9 : 16), bd.n, 't-acc', 'middle', 9.5);
      });
    }
    return svg(x0 + w + 6, H, b, v.cap || 'EQ curve');
  }

  // --- frequency ranges per instrument ----------------------------------------
  function ranges(v) {
    const x0 = 74, w = 456, rh = 22, top = 4, H = top + v.rows.length * rh + 18;
    let b = '';
    [50, 100, 200, 500, 1000, 2000, 5000, 10000].forEach(f => {
      b += `<line x1="${r1(logx(f, x0, w))}" y1="${top}" x2="${r1(logx(f, x0, w))}" y2="${H - 16}" class="s-line" stroke-width=".8"/>`;
      b += T(logx(f, x0, w), H - 4, f >= 1000 ? f / 1000 + 'k' : f, '', 'middle', 8.5);
    });
    v.rows.forEach(([name, lo, hi, red], i) => {
      const y = top + i * rh, a = logx(lo, x0, w), z = logx(hi, x0, w);
      b += T(x0 - 8, y + rh / 2 + 3.5, name, 't-ink', 'end', 10.5);
      b += `<rect x="${r1(a)}" y="${y + 4}" width="${r1(z - a)}" height="${rh - 8}" rx="4" class="${red ? 'f-acc' : 'f-acc2'}" opacity=".85"/>`;
    });
    return svg(x0 + w + 6, H, b, v.cap || 'frequency ranges');
  }

  // --- arrangement -------------------------------------------------------------
  // v.sec: [name, bars]; v.tracks: [name, '1010..' one char per section, 2 = red]; v.energy: one value 0..10 per section
  function arr(v) {
    const left = 74, GW = 480, total = v.sec.reduce((s, x) => s + x[1], 0), rh = 20, top = 30;
    let b = '', x = left;
    const xs = v.sec.map(([name, bars]) => { const o = { x, w: GW * bars / total, name, bars }; x += o.w; return o; });
    xs.forEach((s, i) => {
      b += `<rect x="${r1(s.x + 1)}" y="2" width="${r1(s.w - 2)}" height="24" rx="3" class="${i % 2 ? 'f-line' : 'f-tint'}"/>`;
      b += T(s.x + s.w / 2, 12, s.name, 't-ink', 'middle', s.w < 44 ? 8 : 9.5);
      if (!v.nobars) b += T(s.x + s.w / 2, 22, s.bars + (s.w < 40 ? '' : s.bars === 1 ? ' bar' : ' bars'), '', 'middle', 8);
      else b = b.replace(/y="12"([^>]*)>([^<]*)<\/text>$/, 'y="17"$1>$2</text>');
    });
    (v.tracks || []).forEach(([name, pat], ti) => {
      const y = top + ti * rh;
      b += T(left - 8, y + rh / 2 + 3.5, name, 't-ink', 'end', 10.5);
      xs.forEach((s, i) => {
        const c = pat[i];
        b += `<rect x="${r1(s.x + 1)}" y="${y + 2}" width="${r1(s.w - 2)}" height="${rh - 4}" rx="3" class="${c === '2' ? 'f-acc' : c === '1' ? 'f-acc2' : 'f-tint'}" ${c === '0' || !c ? 'opacity=".7"' : ''}/>`;
      });
    });
    let H = top + (v.tracks || []).length * rh + 4;
    if (v.energy) {
      const eh = 46, ey = H + 6;
      b += T(left - 8, ey + eh / 2 + 3, v.elabel || 'Energy', 't-acc', 'end', 10.5);
      b += `<rect x="${left}" y="${ey}" width="${GW}" height="${eh}" class="f-tint" opacity=".6"/>`;
      const pts = [];
      xs.forEach((s, i) => { const y = ey + eh - 4 - (eh - 8) * v.energy[i] / 10; pts.push(r1(s.x + 4) + ',' + r1(y), r1(s.x + s.w - 4) + ',' + r1(y)); });
      b += `<polyline points="${pts.join(' ')}" class="f-none s-acc" stroke-width="2.4" stroke-linejoin="round"/>`;
      H = ey + eh + 4;
    }
    return svg(left + GW + 2, H, b, v.cap || 'arrangement map');
  }

  // --- compressor transfer curve ----------------------------------------------
  function comp(v) {
    const cw = 250, H = 176;
    let b = '';
    v.items.forEach((it, i) => {
      const x0 = i * cw + 34, y0 = 18, s = 132, px = db => x0 + s * (db + 48) / 48, py = db => y0 + s * (-db) / 48;
      const out0 = it.th + (0 - it.th) / it.ratio;
      b += `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" class="f-tint"/>`;
      b += `<line x1="${px(-48)}" y1="${py(-48)}" x2="${px(0)}" y2="${py(0)}" class="s-muted dash" stroke-width="1"/>`;
      b += `<line x1="${r1(px(it.th))}" y1="${y0}" x2="${r1(px(it.th))}" y2="${y0 + s}" class="s-acc dash" stroke-width="1.1"/>`;
      b += `<polyline points="${px(-48)},${py(-48)} ${r1(px(it.th))},${r1(py(it.th))} ${px(0)},${r1(py(out0))}" class="f-none s-acc2" stroke-width="2.4" stroke-linejoin="round"/>`;
      b += T(px(it.th), y0 + s + 12, 'threshold ' + it.th + ' dB', 't-acc', 'middle', 9);
      b += T(x0 + s / 2, y0 + s + 24, 'input level', '', 'middle', 8.5);
      b += `<text transform="translate(${x0 - 8},${y0 + s / 2}) rotate(-90)" text-anchor="middle" style="font-size:8.5px">output level</text>`;
      b += T(x0, 11, it.name, 't-ink', 'start', 11);
      b += T(px(0) + 4, py(out0) + 3, it.ratio >= 20 ? '∞:1' : it.ratio + ':1', 't-acc2', 'start', 10);
    });
    return svg(v.items.length * cw, H, b, v.cap || 'compressor curve');
  }

  // --- level meters ------------------------------------------------------------
  function meter(v) {
    const min = v.min || -30, bw = 62, top = 16, h = 96, H = top + h + 20, left = 34;
    const yOf = db => top + h * (db / min);
    let b = '';
    for (let db = 0; db >= min; db -= 6) {
      b += `<line x1="${left}" y1="${r1(yOf(db))}" x2="${left + v.items.length * bw}" y2="${r1(yOf(db))}" class="s-line" stroke-width="${db === 0 ? 1.3 : .8}"/>`;
      b += T(left - 5, yOf(db) + 3, db, '', 'end', 8.5);
    }
    v.items.forEach(([name, db, red], i) => {
      const x = left + i * bw + 14, y = yOf(db);
      b += `<rect x="${x}" y="${r1(y)}" width="${bw - 28}" height="${r1(top + h - y)}" rx="3" class="${red ? 'f-acc' : 'f-acc2'}" opacity=".9"/>`;
      b += T(x + (bw - 28) / 2, y - 4, db, 't-ink', 'middle', 9.5);
      b += T(x + (bw - 28) / 2, top + h + 13, name, 't-ink', 'middle', 9.5);
    });
    return svg(left + v.items.length * bw + 4, H, b, v.cap || 'level meters');
  }

  // --- stereo and depth field --------------------------------------------------
  // v.items: [name, pan -1..1, depth 0 front .. 1 back, red?]
  function stereo(v) {
    const W = 532, H = 196, x0 = 44, w = 470, y0 = 10, h = 150;
    let b = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" class="f-tint"/>`;
    b += `<line x1="${x0 + w / 2}" y1="${y0}" x2="${x0 + w / 2}" y2="${y0 + h}" class="s-line" stroke-width="1"/>`;
    [['Left', 0, 'start'], ['Centre', .5, 'middle'], ['Right', 1, 'end']].forEach(([s, p, a]) => { b += T(x0 + w * p, y0 + h + 14, s, 't-ink', a, 10); });
    if (!v.flat) {
      b += `<text transform="translate(22,${y0 + 14})" text-anchor="middle" style="font-size:9px">back</text>`;
      b += `<text transform="translate(22,${y0 + h - 6})" text-anchor="middle" style="font-size:9px">front</text>`;
    }
    b += `<path d="M${x0 + w / 2 - 9},${H - 2} a9,9 0 0 1 18,0 z" class="f-ink"/>` + T(x0 + w / 2 + 14, H - 4, 'you', '', 'start', 9);
    v.items.forEach(([name, pan, depth, red]) => {
      const x = x0 + w / 2 + pan * (w / 2 - 34), y = y0 + h - 18 - depth * (h - 40);
      b += `<circle cx="${r1(x)}" cy="${r1(y)}" r="6" class="${red ? 'f-acc' : 'f-acc2'}"/>`;
      b += T(x, y - 10, name, 't-ink', 'middle', 10);
    });
    return svg(W, H, b, v.cap || 'stereo field');
  }

  // --- circle of fifths --------------------------------------------------------
  function circle(v) {
    const maj = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'D♭', 'A♭', 'E♭', 'B♭', 'F'];
    const min = ['Am', 'Em', 'Bm', 'F♯m', 'C♯m', 'G♯m', 'D♯m', 'B♭m', 'Fm', 'Cm', 'Gm', 'Dm'];
    const sig = ['0', '1♯', '2♯', '3♯', '4♯', '5♯', '6♯', '5♭', '4♭', '3♭', '2♭', '1♭'];
    const on = new Set(v.on || []), root = new Set(v.root || []), S = 300, c = S / 2;
    let b = `<circle cx="${c}" cy="${c}" r="118" class="f-tint"/><circle cx="${c}" cy="${c}" r="74" class="f-sheet"/><circle cx="${c}" cy="${c}" r="42" class="f-tint"/>`;
    maj.forEach((k, i) => {
      const a = (i * 30 - 90) * Math.PI / 180, x = c + 96 * Math.cos(a), y = c + 96 * Math.sin(a);
      const lit = on.has(k) || root.has(k);
      if (lit) b += `<circle cx="${r1(x)}" cy="${r1(y)}" r="17" class="${root.has(k) ? 'f-acc' : 'f-acc2'}"/>`;
      b += T(x, y + 4.5, k, lit ? 't-on' : 't-ink', 'middle', 13);
      b += T(c + 58 * Math.cos(a), c + 58 * Math.sin(a) + 3.5, min[i], '', 'middle', 9.5);
      b += T(c + 136 * Math.cos(a), c + 136 * Math.sin(a) + 3.5, sig[i], '', 'middle', 9);
    });
    b += T(c, c - 2, 'major outside', '', 'middle', 7.5) + T(c, c + 8, 'minor inside', '', 'middle', 7.5);
    return `<div class="vizwrap"><svg class="viz" viewBox="0 0 ${S} ${S}" style="max-width:300px" role="img" aria-label="${esc(v.cap || 'circle of fifths')}">${b}</svg></div>`;
  }

  // --- sample slices on pads ---------------------------------------------------
  function slices(v) {
    const n = v.n || 8, W = 520, H = 108, top = 18, h = 70, bars = 208;
    let b = `<rect x="0" y="${top}" width="${W}" height="${h}" class="f-tint"/>`, seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < bars; i++) {
      const pos = (i / bars) * n, ph = pos % 1, a = Math.max(.08, Math.exp(-3.2 * ph) * (.55 + .45 * rnd()));
      const bh = a * (h - 8);
      b += `<rect x="${r1(i * W / bars)}" y="${r1(top + h / 2 - bh / 2)}" width="${r1(W / bars - .8)}" height="${r1(bh)}" class="f-acc2"/>`;
    }
    for (let k = 0; k < n; k++) {
      const x = k * W / n;
      b += `<line x1="${r1(x + .8)}" y1="${top - 4}" x2="${r1(x + .8)}" y2="${top + h}" class="s-acc" stroke-width="1.6"/>`;
      b += T(x + 5, 11, 'pad ' + (k + 1), 't-acc', 'start', 9.5);
    }
    b += T(0, H - 4, 'each red line is a slice start, placed on the transient', '', 'start', 9);
    return svg(W, H, b, v.cap || 'sample slices');
  }

  // --- the 52-week road --------------------------------------------------------
  function road(v) {
    const W = 520, cw = W / 52, P = window.PHASES;
    let b = '';
    for (let wk = 1; wk <= 52; wk++) {
      const p = P.findIndex(ph => wk >= ph.from && wk <= ph.to), here = v.at === wk, done = v.at && wk < v.at;
      b += `<rect x="${r1((wk - 1) * cw + .6)}" y="${here ? 2 : 8}" width="${r1(cw - 1.2)}" height="${here ? 30 : 18}" rx="1.5" class="${here ? 'f-acc' : done ? 'f-acc2' : p % 2 ? 'f-line' : 'f-tint'} ${here || done ? '' : 's-muted'}" stroke-width=".5"/>`;
    }
    P.forEach((ph, i) => {
      const x = (ph.from - 1) * cw, w = (ph.to - ph.from + 1) * cw;
      b += `<line x1="${r1(x + .6)}" y1="34" x2="${r1(x + .6)}" y2="62" class="s-muted" stroke-width=".8"/>`;
      b += T(x + 4, 46, String(i), 't-acc', 'start', 10);
      if (w >= 40) b += T(x + 4, 58, ph.short, 't-ink', 'start', 9.5);
    });
    return svg(W, 64, b, v.cap || 'the year as 52 weeks in seven phases');
  }

  // --- schematic of the controller --------------------------------------------
  function mpk() {
    const W = 520, H = 250;
    let b = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" class="f-tint s-ink" stroke-width="1.6"/>`;
    b += `<circle cx="46" cy="52" r="24" class="f-sheet s-ink" stroke-width="1.4"/><circle cx="46" cy="52" r="10" class="f-acc"/>`;
    b += T(46, 92, 'joystick', 't-ink', 'middle', 9.5) + T(46, 103, 'bend / mod', '', 'middle', 8.5);
    for (let p = 1; p <= 8; p++) {
      const col = (p - 1) % 4, row = p > 4 ? 0 : 1, x = 98 + col * 52, y = 20 + row * 46;
      b += `<rect x="${x}" y="${y}" width="44" height="38" rx="5" class="f-acc"/>` + T(x + 22, y + 23, String(p), 't-on', 'middle', 11);
    }
    b += T(200, 122, '8 pads · bank A and bank B', 't-ink', 'middle', 9.5);
    for (let k = 0; k < 8; k++) {
      const x = 340 + (k % 4) * 42, y = 38 + Math.floor(k / 4) * 44;
      b += `<circle cx="${x}" cy="${y}" r="14" class="f-sheet s-ink" stroke-width="1.4"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 12}" class="s-acc2" stroke-width="2.4"/>`;
    }
    b += T(403, 122, '8 knobs · filter, sends, levels', 't-ink', 'middle', 9.5);
    const kx = 14, kw = (W - 28) / 15, ky = 136, kh = 100, wI = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 }, bL = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };
    let wh = '', bl = '';
    for (let i = 0; i < 25; i++) {
      const o = Math.floor(i / 12), pc = i % 12;
      if (pc in wI) { const x = kx + (o * 7 + wI[pc]) * kw; wh += `<rect x="${r1(x + .6)}" y="${ky}" width="${r1(kw - 1.2)}" height="${kh}" rx="3" class="f-sheet s-ink" stroke-width="1.1"/>`; if (pc === 0) wh += T(x + kw / 2, ky + kh - 8, 'C', 't-acc', 'middle', 10); }
      else { const x = kx + (o * 7 + bL[pc] + 1) * kw - 9.5; bl += `<rect x="${r1(x)}" y="${ky}" width="19" height="60" rx="2" class="f-ink"/>`; }
    }
    return svg(W, H, b + wh + bl, 'schematic of an MPK mini: joystick, eight pads, eight knobs and twenty-five keys');
  }

  // --- flow of boxes and arrows (HTML) ----------------------------------------
  function chain(v) {
    return '<ol class="chain">' + v.steps.map(s => Array.isArray(s) ? `<li>${esc(s[0])}<small>${esc(s[1])}</small></li>` : `<li>${esc(s)}</li>`).join('') + '</ol>';
  }

  const R = { keys, pads, grid, roll, env, filter, wave, eq, ranges, arr, comp, meter, stereo, circle, slices, road, mpk, chain };
  window.drawViz = v => {
    const inner = R[v.k](v);
    return `<figure>${v.title ? `<p class="ft">${esc(v.title)}</p>` : ''}${inner}${v.cap ? `<figcaption>${esc(v.cap)}</figcaption>` : ''}</figure>`;
  };
  window.escHtml = esc;
})();
