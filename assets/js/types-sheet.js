/* رائدة — Raida · types-sheet: the maths lesson blocks, ported into the engine.
   Same renderers and same scoring as the standalone lesson pages, exposed as
   RAIDA_TYPES so a lesson is just another model. Arabic only, offline. */
(function () {
  'use strict';
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  var KEYS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز'];
  var PAL = [['#fdf0dd', '#8a3f06'], ['#e8f1fb', '#1f4e79'], ['#eaf6ee', '#1f6b3d'],
             ['#fbeee6', '#a1442a'], ['#f3ecf9', '#5b3a86'], ['#e9f5f7', '#1c6272']];
  var state = {}, store = {};
  function save() { }

  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function num(v) { return String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
    .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
    .replace(/[\s\u00A0]/g, ''); }
  function h32(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seeded(a, seed) { var r = a.slice(), h = h32(String(seed));
    function rnd() { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }
    for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = r[i]; r[i] = r[j]; r[j] = t; } return r; }

  function input(k, w) {
    var i = document.createElement('input');
    i.className = 'blank'; i.type = 'text'; i.inputMode = 'numeric'; i.autocomplete = 'off';
    i.setAttribute('aria-label', 'الفراغ ' + (k + 1));
    if (w) { i.style.width = w + 'px'; i.style.minWidth = w + 'px'; }
    return i;
  }

  function frSpan(txt) { var p = String(txt).split('/'), w = el('span', 'fr');
    w.appendChild(el('span', 'n', p[0])); w.appendChild(el('span', 'd', p[1] || '')); return w; }

  function options(host, b, onPick) {
    var wrap = el('div', 'opts'), btns = [];
    seeded(b.options, b.id).forEach(function (o, i) {
      var btn = el('button', 'opt'); btn.type = 'button';
      btn.appendChild(el('span', 'key', KEYS[i] || String(i + 1)));
      var v = el('span', 'val');
      if (b.optKind === 'frac') v.appendChild(frSpan(o)); else v.textContent = String(o);
      btn.appendChild(v);
      btn.onclick = function () {
        if (state[b.id].locked) return;
        state[b.id].value = String(o);
        btns.forEach(function (x) { x.classList.toggle('sel', x === btn); });
        store[b.id] = String(o); save();
      };
      btn.dataset.value = String(o); btns.push(btn); wrap.appendChild(btn);
    });
    host.appendChild(wrap);
    state[b.id] = { kind: 'choice', btns: btns, value: store[b.id] != null ? store[b.id] : null, want: String(b.answer) };
    if (store[b.id] != null) btns.forEach(function (x) { x.classList.toggle('sel', String(x.dataset.value) === String(store[b.id])); });
    return btns;
  }

  /* ---------------- summary ---------------- */
  function renderSummary(b, host) {
    var card = el('section', 'sum');
    var head = el('div', 'sum-head');
    head.appendChild(el('span', 't', b.title || 'ملخص الدرس'));
    var tog = el('span', 'tog', 'إخفاء');
    head.appendChild(tog);
    var body = el('div', 'sum-body');
    var pic = el('div', 'fig-pic'); pic.innerHTML = b.svg || ''; body.appendChild(pic);
    if (b.lines && b.lines.length) {
      var lines = el('div', 'sum-lines');
      b.lines.forEach(function (t) {
        if (/^[\s0-9+\-\u2212\u00D7\u00F7=\u00B7.,:]+$/.test(t) && /[0-9]/.test(t)) lines.appendChild(el('span', 'eq', t));
        else lines.appendChild(el('div', null, t));
      });
      body.appendChild(lines);
    }
    if (store.__sum === 'hide') body.classList.add('hide'), tog.textContent = 'إظهار';
    head.onclick = function () {
      var hid = body.classList.toggle('hide');
      tog.textContent = hid ? 'إظهار' : 'إخفاء';
      store.__sum = hid ? 'hide' : 'show'; save();
    };
    card.appendChild(head); card.appendChild(body);
    host.appendChild(card);
  }

  /* ---------------- fill ---------------- */
  function renderFill(b, wrap) {
    var ins = [], saved = store[b.id] || [];
    if (b.svg) { var pic = el('div', 'fig-pic'); pic.innerHTML = b.svg; wrap.appendChild(pic); }
    String(b.prompt).split('\n').forEach(function (line) {
      var parts = line.split(/_{2,}/);
      var row = el('div', 'eq' + (parts.length > 3 ? ' multi' : ''));
      parts.forEach(function (p, i) {
        if (p) row.appendChild(el('span', null, p.trim()));
        if (i < parts.length - 1) {
          var inp = input(ins.length); ins.push(inp); row.appendChild(inp);
          inp.oninput = function () { store[b.id] = ins.map(function (x) { return x.value; }); save(); };
        }
      });
      wrap.appendChild(row);
    });
    ins.forEach(function (x, k) { if (saved[k] != null) x.value = saved[k]; });
    state[b.id] = { kind: 'fill', inputs: ins, vals: b.answers.slice() };
  }

  /* ---------------- groups ---------------- */
  function renderGroups(b, wrap) {
    var pic = el('div', 'mg-pic'), perRow = Math.ceil(Math.sqrt(b.each));
    for (var g = 0; g < b.groups; g++) {
      var box = el('div', 'mg-group'); box.style.width = (perRow * 28 + 22) + 'px';
      for (var i = 0; i < b.each; i++) { var it = el('span', 'mg-item'); it.innerHTML = b.iconSvg || ''; box.appendChild(it); }
      pic.appendChild(box);
    }
    wrap.appendChild(pic);
    var row = el('div', 'mg-ask');
    var i0 = input(0, 82);
    row.appendChild(el('span', null, b.lead || 'الْمَجْمُوعُ:')); row.appendChild(i0);
    wrap.appendChild(row);
    if (store[b.id]) i0.value = store[b.id];
    i0.oninput = function () { store[b.id] = i0.value; save(); };
    state[b.id] = { kind: 'total', inputs: [i0], want: [String(b.groups * b.each)], total: b.groups * b.each };
  }

  /* ---------------- strip ---------------- */
  function renderBar(b, wrap) {
    var total = b.ask === 'whole' ? (b.a + b.b) : b.whole;
    var answer = b.ask === 'whole' ? total : (b.whole - b.part);
    var strip = el('div', 'strip'), row = el('div', 'strip-row');
    var inp = document.createElement('input');
    inp.className = 'blank'; inp.type = 'text'; inp.inputMode = 'numeric'; inp.autocomplete = 'off';
    inp.setAttribute('aria-label', 'الجواب'); inp.style.width = '110px'; inp.style.minWidth = '110px';
    if (b.ask === 'whole') {
      [b.a, b.b].forEach(function (v) {
        var d = el('div', 'strip-seg'); d.style.flex = String(Math.max(1, v));
        d.appendChild(el('span', null, String(v))); row.appendChild(d);
      });
      strip.appendChild(row);
      var whole = el('div', 'strip-whole');
      whole.appendChild(el('span', 'lab', 'الْكُلُّ')); whole.appendChild(inp);
      strip.appendChild(whole);
    } else {
      var d1 = el('div', 'strip-seg'); d1.style.flex = String(Math.max(1, b.part));
      d1.appendChild(el('span', null, String(b.part))); row.appendChild(d1);
      var d2 = el('div', 'strip-seg q'); d2.style.flex = String(Math.max(1, b.whole - b.part));
      d2.appendChild(inp); row.appendChild(d2);
      strip.appendChild(row);
      var whole2 = el('div', 'strip-whole');
      whole2.appendChild(el('span', 'lab', 'الْكُلُّ'));
      whole2.appendChild(el('span', 'val', String(b.whole)));
      strip.appendChild(whole2);
    }
    wrap.appendChild(strip);
    if (store[b.id]) inp.value = store[b.id];
    inp.oninput = function () { store[b.id] = inp.value; save(); };
    state[b.id] = { kind: 'total', inputs: [inp], want: [String(answer)], total: answer };
  }

  /* ---------------- figure ---------------- */
  function renderFig(b, wrap) {
    if (b.svg) { var pic = el('div', 'fig-pic'); pic.innerHTML = b.svg; wrap.appendChild(pic); }
    if (b.ask === 'choose') { options(wrap, b); return; }
    var ins = [], row = el('div', 'eq');
    if (b.ask === 'frac') {
      var box = el('span', 'fr-ans');
      var i1 = input(0, 70), i2 = input(1, 70);
      box.appendChild(i1); box.appendChild(el('span', 'bar-line')); box.appendChild(i2);
      row.appendChild(box); ins = [i1, i2];
    } else {
      var i0 = input(0, 78); row.appendChild(i0); ins = [i0];
    }
    if (b.unit) row.appendChild(el('span', null, b.unit));
    wrap.appendChild(row);
    var saved = store[b.id] || [];
    ins.forEach(function (x, k) {
      if (saved[k] != null) x.value = saved[k];
      x.oninput = function () { store[b.id] = ins.map(function (y) { return y.value; }); save(); };
    });
    state[b.id] = { kind: 'fill', inputs: ins, vals: b.answers.slice() };
  }

  /* ---------------- column operation (stage-1 mechanics) ---------------- */
  function renderCol(b, wrap) {
    var A = String(b.a), B = String(b.b), op = b.op === '-' ? '−' : '+';
    var res = String(op === '+' ? (b.a + b.b) : (b.a - b.b));
    var n = Math.max(A.length, B.length, res.length);
    var box = el('div', 'vop vop-n' + Math.min(n, 6));
    box.style.gridTemplateColumns = 'var(--vops,34px) repeat(' + n + ', var(--vopw,46px))';
    if (b.op === '-') {
      box.appendChild(el('div', 'cnote',
        'أَشْطُبُ الرَّقْمَ، وَأَكْتُبُ الْبَاقِيَ بِالْأَحْمَرِ فَوْقَهُ، ثُمَّ أُتِمُّ الطَّرْحَ.'));
    }
    function cell(cls, txt) { return el('span', cls || 'c-d', txt == null ? '' : txt); }
    var carryCells = [], borrowCells = [], digits = [], taps = [];
    var isSub = op === '−';
    var carryRow = el('div', 'ln');
    carryRow.appendChild(cell('c-sign'));
    for (var c = 0; c < n; c++) {
      if (isSub) {
        var nb = document.createElement('input');
        nb.className = 'borrow-box'; nb.inputMode = 'numeric'; nb.maxLength = 2; nb.dir = 'ltr';
        nb.setAttribute('aria-label', 'المبادلة');
        borrowCells.push(nb); carryRow.appendChild(nb);
      } else if (c < n - 1) {
        var cr = document.createElement('input');
        cr.className = 'carry-circle'; cr.inputMode = 'numeric'; cr.maxLength = 2; cr.dir = 'ltr';
        cr.setAttribute('aria-label', 'الاحتفاظ'); cr.title = 'الاحتفاظ (اختياري)';
        carryCells[c] = cr; carryRow.appendChild(cr);
      } else carryRow.appendChild(cell('c-d'));
    }
    box.appendChild(carryRow);
    function line(str, sign) {
      var ln = el('div', 'ln');
      ln.appendChild(cell('c-sign', sign || ''));
      var padded = String(str).padStart(n, ' ');
      for (var i = 0; i < n; i++) ln.appendChild(cell('c-d', padded[i].trim()));
      return ln;
    }
    var lineA = line(A);
    if (isSub) {
      Array.prototype.forEach.call(lineA.children, function (node, idx) {
        if (idx === 0 || !String(node.textContent || '').trim()) return;
        node.classList.add('c-tap');
        node.setAttribute('role', 'button');
        node.title = 'اضغط لشطب الرقم';
        node.onclick = function () { node.classList.toggle('struck'); };
        taps.push(node);
      });
    }
    box.appendChild(lineA);
    box.appendChild(line(B, op));
    box.appendChild(el('div', 'c-rule'));
    var ansLine = el('div', 'ln');
    ansLine.appendChild(cell('c-sign'));
    var paddedRes = res.padStart(n, ' ');
    var saved = store[b.id] || [];
    for (var i2 = 0; i2 < n; i2++) {
      if (paddedRes[i2].trim() === '') { ansLine.appendChild(cell('c-d')); continue; }
      var inp = document.createElement('input');
      inp.className = 'c-in'; inp.inputMode = 'numeric'; inp.maxLength = 1; inp.dir = 'ltr';
      inp.setAttribute('aria-label', 'رقم النتيجة ' + (i2 + 1));
      var pos = digits.length;
      if (saved[pos] != null) inp.value = saved[pos];
      inp.oninput = function () { store[b.id] = digits.map(function (d) { return d.value; }); save(); };
      digits.push(inp); ansLine.appendChild(inp);
    }
    box.appendChild(ansLine);
    wrap.appendChild(box);
    state[b.id] = { kind: 'col', digits: digits, box: box, res: res, carryCells: carryCells, borrowCells: borrowCells, taps: taps };
  }

  /* ---------------- multiplication table ---------------- */
  function renderTab(b, wrap) {
    var g = el('div', 'tab');
    var cols = b.cols, rows = b.rows;
    g.style.gridTemplateColumns = 'repeat(' + (cols.length + 1) + ', 46px)';
    g.appendChild(el('div', 'th', '×'));
    cols.forEach(function (c) { g.appendChild(el('div', 'th', String(c))); });
    var cells = [], saved = store[b.id] || [];
    rows.forEach(function (r) {
      g.appendChild(el('div', 'th', String(r)));
      cols.forEach(function (c) {
        var inp = document.createElement('input');
        inp.type = 'text'; inp.inputMode = 'numeric'; inp.maxLength = 3; inp.dir = 'ltr';
        inp.setAttribute('aria-label', r + ' × ' + c);
        var k = cells.length;
        if (saved[k] != null) inp.value = saved[k];
        inp.oninput = function () { store[b.id] = cells.map(function (x) { return x.value; }); save(); };
        cells.push(inp); g.appendChild(inp);
      });
    });
    wrap.appendChild(g);
    state[b.id] = { kind: 'tab', cells: cells, rows: rows, cols: cols };
  }

  /* ---------------- yes / no rows ---------------- */
  function renderYn(b, wrap) {
    var host = el('div', 'yn'), recs = [];
    b.rows.forEach(function (r, ri) {
      var row = el('div', 'row');
      var lab = el('div', 'lab', r.lab);
      if (/[0-9\u0660-\u0669]/.test(r.lab) && /[\u2212+\-\u00D7\u00F7]/.test(r.lab)) {
        lab.dir = 'ltr'; lab.style.textAlign = 'right';
      }
      row.appendChild(lab);
      var pick = el('div', 'pick'), btns = [];
      ['نعم', 'لا'].forEach(function (v) {
        var btn = el('button', null, v); btn.type = 'button';
        btn.onclick = function () {
          if (state[b.id].locked) return;
          recs[ri].val = v;
          btns.forEach(function (x) { x.classList.toggle('sel', x === btn); });
          store[b.id] = recs.map(function (x) { return x.val || ''; }); save();
        };
        btns.push(btn); pick.appendChild(btn);
      });
      var savedVals = store[b.id] || [];
      if (savedVals[ri]) btns.forEach(function (x, k) { if (x.textContent === savedVals[ri]) x.classList.add('sel'); });
      recs.push({ btns: btns, want: r.ans, val: savedVals[ri] || null });
      row.appendChild(pick); host.appendChild(row);
    });
    wrap.appendChild(host);
    state[b.id] = { kind: 'yn', recs: recs };
  }

  /* ---------------- scoring ---------------- */
  function itemFrac(b) {
    var s = state[b.id];
    if (!s) return 0;
    if (s.kind === 'fill') {
      if (!s.inputs.length) return 0;
      var g = 0;
      s.inputs.forEach(function (inp, k) { if (num(inp.value) === num(b.answers[k])) g++; });
      return g / s.inputs.length;
    }
    if (s.kind === 'choice') return (s.value != null && String(s.value) === String(s.want)) ? 1 : 0;
    if (s.kind === 'total') {
      if (!s.inputs.length) return 0;
      var g2 = 0;
      s.inputs.forEach(function (inp, k) { if (num(inp.value) === num(s.want[k])) g2++; });
      return g2 / s.inputs.length;
    }
    if (s.kind === 'col') {
      var v = s.digits.map(function (d) { return num(d.value); }).join('');
      return v && v === s.res ? 1 : 0;
    }
    if (s.kind === 'tab') {
      var good = 0;
      s.cells.forEach(function (inp, k) {
        var r = s.rows[Math.floor(k / s.cols.length)], c = s.cols[k % s.cols.length];
        if (num(inp.value) === num(r * c)) good++;
      });
      return s.cells.length ? good / s.cells.length : 0;
    }
    if (s.kind === 'yn') {
      var good2 = 0;
      s.recs.forEach(function (r) { if (r.val === r.want) good2++; });
      return s.recs.length ? good2 / s.recs.length : 0;
    }
    return 0;
  }

  function markItem(b, node) {
    var fr = itemFrac(b), ok = fr >= 0.999, s = state[b.id];
    s.locked = true;
    node.classList.add(ok ? 'ok' : 'no');
    if (s.kind === 'choice') {
      s.btns.forEach(function (btn) {
        btn.disabled = true;
        var right = String(btn.dataset.value) === String(s.want);
        if (right) btn.classList.add('ok');
        else if (btn.classList.contains('sel')) btn.classList.add('no');
      });
    } else if (s.kind === 'yn') {
      s.recs.forEach(function (r) {
        r.btns.forEach(function (btn) {
          btn.disabled = true;
          if (btn.textContent === r.want) btn.classList.add('ok');
          else if (btn.classList.contains('sel')) btn.classList.add('no');
        });
      });
    } else if (s.kind === 'tab') {
      s.cells.forEach(function (inp, k) {
        var r = s.rows[Math.floor(k / s.cols.length)], c = s.cols[k % s.cols.length];
        inp.disabled = true;
        if (num(inp.value) !== num(r * c)) { inp.classList.add('no'); inp.value = r * c; }
        else inp.classList.add('ok');
      });
    } else if (s.kind === 'col') {
      s.digits.forEach(function (d, k) {
        d.disabled = true;
        if (num(d.value) !== num(s.res[k])) { d.classList.add('no'); d.value = s.res[k]; }
        else d.classList.add('ok');
      });
      s.carryCells.forEach(function (x) { if (x) x.disabled = true; });
      s.borrowCells.forEach(function (x) { x.disabled = true; });
      s.box.classList.add(ok ? 'ok' : 'no');
    } else {
      s.inputs.forEach(function (inp, k) {
        var want = (s.kind === 'fill') ? b.answers[k] : s.want[k];
        inp.disabled = true;
        if (num(inp.value) !== num(want)) { inp.classList.add('no'); inp.value = want; }
        else inp.classList.add('ok');
      });
    }
    var badge = el('span', 'badge ' + (ok ? 'ok' : 'no'), ok ? '✓ صحيح' : (fr > 0 ? '✗ ناقص' : '✗ خطأ'));
    if (s.kind === 'col') node.appendChild(badge);
    else {
      var qt = node.querySelector('.qt') || node.querySelector('.eq') || node.querySelector('.mg-ask') || node;
      if (qt) qt.appendChild(badge);
    }
    if (!ok) {
      var txt = null;
      if (s.kind === 'col') txt = 'النَّتِيجَةُ: ' + s.res;
      else if (s.kind === 'fill') txt = 'الصَّوَابُ: ' + b.answers.join(' · ');
      else if (s.kind === 'total') txt = 'الصَّوَابُ: ' + s.want.join(' · ');
      else if (s.kind === 'choice') txt = 'الصَّوَابُ: ' + s.want;
      else if (s.kind === 'yn') txt = 'الصَّوَابُ: ' + s.recs.map(function (r, i) { return (i + 1) + ') ' + r.want; }).join('  ');
      if (txt) { var f = el('div', 'fix'); f.textContent = txt; node.appendChild(f); }
    }
  }


  /* ---------------- engine adapters ---------------- */
  function sheetType(render) {
    return function (b, st, onChange) {
      var host = el('div', 'sh');
      if (b.qt && b.q) host.appendChild(el('div', 'qt', b.q));
      var sp = b.prompt;
      if (b.q) b.prompt = b.q;
      render(b, host);
      b.prompt = sp;
      host.addEventListener('input', onChange);
      host.addEventListener('click', onChange);
      return {
        el: host,
        credit: function () { return itemFrac(b); },
        answered: function () { var s = state[b.id]; return !!(s && itemFrac(b) > 0); },
        mark: function () { markItem(b, host); },
        fix: function () { return ''; }
      };
    };
  }
  /* ---------------- the seven kinds that had no handler ---------------- */
  function head(b, host) { if (b.q) host.appendChild(el('div', 'qt', b.q)); }
  function badge(host, ok, right) {
    host.appendChild(el('span', 'badge ' + (ok ? 'ok' : 'no'), ok ? '✓ صحيح' : '✗ خطأ'));
    if (!ok && right) host.appendChild(el('div', 'fix', right));
  }
  function box(host, css) { var d = el('div'); d.style.cssText = css; host.appendChild(d); return d; }
  function tapChip(txt, onTap) {
    var t = el('button', null, txt); t.type = 'button';
    t.style.cssText = 'min-width:50px;height:46px;padding:0 10px;border:2px solid #c9bda6;border-radius:12px;' +
      'background:#fff;font:inherit;font-weight:800;font-size:1.05rem;color:#20180f;cursor:pointer';
    t.onclick = onTap;
    return t;
  }
  function paint(t, on) {
    t.style.background = on ? '#7a4a1f' : '#fff';
    t.style.color = on ? '#fff' : '#20180f';
    t.classList.toggle('on', !!on);
  }
  function sameSet(a, b2) {
    if (a.length !== b2.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b2[i]) return false;
    return true;
  }

  /* les multiples : je touche les nombres */
  function typeMultiples(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var wrap = box(host, 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0');
    var sel = {}, lock = false, chips = [];
    b.nums.forEach(function (v) {
      var t = tapChip(String(v), function () {
        if (lock) return;
        if (sel[v]) { delete sel[v]; paint(t, false); } else { sel[v] = 1; paint(t, true); }
        onChange();
      });
      t.dataset.v = v; chips.push({ t: t, v: v }); wrap.appendChild(t);
    });
    function credit() {
      var got = Object.keys(sel).map(Number).sort(function (x, y) { return x - y; });
      return sameSet(got, b.target.slice().sort(function (x, y) { return x - y; })) ? 1 : 0;
    }
    return { el: host, credit: credit, answered: function () { return Object.keys(sel).length > 0; },
      mark: function () {
        lock = true;
        chips.forEach(function (c) { c.t.disabled = true; paint(c.t, b.target.indexOf(c.v) >= 0); });
        badge(host, credit() >= 1, 'الصَّوَابُ: ' + b.target.join(' · '));
      }, fix: function () { return ''; } };
  }

  /* les suites : je complete les nombres manquants */
  function typeSeq(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var ins = [], want = [], lock = false;
    b.rows.forEach(function (r) {
      var row = box(host, 'display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap;' +
        'margin:8px 0;font-weight:800;font-size:1.1rem');
      var k = 0;
      r.seq.forEach(function (v) {
        if (v == null) {
          var i = input(ins.length, 62);
          i.oninput = onChange;
          ins.push(i); want.push(r.ans[k++]); row.appendChild(i);
        } else row.appendChild(el('span', null, String(v)));
      });
    });
    function credit() {
      if (!ins.length) return 0;
      var g = 0;
      ins.forEach(function (i, k) { if (num(i.value) === num(want[k])) g++; });
      return g / ins.length;
    }
    return { el: host, credit: credit, answered: function () { return ins.some(function (i) { return i.value !== ''; }); },
      mark: function () {
        lock = true;
        ins.forEach(function (i, k) {
          i.disabled = true;
          if (num(i.value) !== num(want[k])) { i.classList.add('no'); i.value = want[k]; } else i.classList.add('ok');
        });
        badge(host, credit() >= 1, 'الصَّوَابُ: ' + want.join(' · '));
      }, fix: function () { return ''; } };
  }

  /* la table de multiplication : une ligne par nombre */
  function typeTab4(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var g = box(host, 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px;margin:10px auto;max-width:420px');
    var ins = [], want = [], lock = false;
    for (var i = 1; i <= b.upto; i++) {
      var row = box(g, 'display:flex;align-items:center;gap:8px;justify-content:flex-end;font-weight:800');
      row.appendChild(el('span', null, b.n + ' × ' + i + ' ='));
      if (b.given.indexOf(i) >= 0) { row.appendChild(el('span', null, String(b.n * i))); }
      else {
        var inp = input(ins.length, 58); inp.oninput = onChange;
        ins.push(inp); want.push(b.n * i); row.appendChild(inp);
      }
    }
    function credit() {
      if (!ins.length) return 0;
      var good = 0;
      ins.forEach(function (x, k) { if (num(x.value) === num(want[k])) good++; });
      return good / ins.length;
    }
    return { el: host, credit: credit, answered: function () { return ins.some(function (x) { return x.value !== ''; }); },
      mark: function () {
        lock = true;
        ins.forEach(function (x, k) {
          x.disabled = true;
          if (num(x.value) !== num(want[k])) { x.classList.add('no'); x.value = want[k]; } else x.classList.add('ok');
        });
        badge(host, credit() >= 1, 'الصَّوَابُ: ' + want.join(' · '));
      }, fix: function () { return ''; } };
  }

  /* la grille : je touche les cases pour trouver le جداء */
  function typeSqgrid(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var g = box(host, 'display:grid;grid-template-columns:repeat(' + b.cols + ',30px);gap:4px;justify-content:center;margin:10px 0');
    var cells = [], on = {}, lock = false;
    for (var r = 0; r < b.rows; r++) for (var c = 0; c < b.cols; c++) {
      (function (idx) {
        var t = el('button', 'sqc'); t.type = 'button'; t.dataset.i = idx;
        t.style.cssText = 'width:30px;height:30px;border:1.5px solid #c9bda6;border-radius:6px;background:#fff;cursor:pointer';
        t.onclick = function () {
          if (lock) return;
          if (on[idx]) { delete on[idx]; t.style.background = '#fff'; } else { on[idx] = 1; t.style.background = '#7a4a1f'; }
          onChange();
        };
        cells.push(t); g.appendChild(t);
      })(r * b.cols + c);
    }
    var row = box(host, 'display:flex;align-items:center;gap:8px;justify-content:center;font-weight:800;margin:6px 0');
    row.appendChild(el('span', null, 'الْجِدَاءُ:'));
    var prod = input(0, 72); prod.className = 'blank'; prod.oninput = onChange; row.appendChild(prod);
    function credit() {
      var n = Object.keys(on).length;
      return (n === b.a * b.b && num(prod.value) === num(b.a * b.b)) ? 1 : 0;
    }
    return { el: host, credit: credit, answered: function () { return Object.keys(on).length > 0 || prod.value !== ''; },
      mark: function () {
        lock = true;
        cells.forEach(function (t) { t.disabled = true; });
        prod.disabled = true;
        if (num(prod.value) !== num(b.a * b.b)) { prod.classList.add('no'); prod.value = b.a * b.b; } else prod.classList.add('ok');
        badge(host, credit() >= 1, 'الصَّوَابُ: ' + b.a + ' × ' + b.b + ' = ' + (b.a * b.b));
      }, fix: function () { return ''; } };
  }

  /* les fractions : je choisis le disque et je colorie */
  function typeMatch2c(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var NS = 'http://www.w3.org/2000/svg';
    function disc(k, j, size) {
      var s = document.createElementNS(NS, 'svg');
      s.setAttribute('viewBox', '0 0 100 100'); s.setAttribute('width', size); s.setAttribute('height', size);
      for (var i = 0; i < k; i++) {
        var a0 = (i / k) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / k) * 2 * Math.PI - Math.PI / 2;
        var p = document.createElementNS(NS, 'path');
        var x0 = 50 + 46 * Math.cos(a0), y0 = 50 + 46 * Math.sin(a0);
        var x1 = 50 + 46 * Math.cos(a1), y1 = 50 + 46 * Math.sin(a1);
        var large = (a1 - a0) > Math.PI ? 1 : 0;
        p.setAttribute('d', 'M50 50 L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A46 46 0 ' + large + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z');
        p.setAttribute('fill', i < j ? '#7a4a1f' : '#fff');
        p.setAttribute('stroke', '#7a4a1f'); p.setAttribute('stroke-width', '2');
        s.appendChild(p);
      }
      return s;
    }
    var wrap = box(host, 'display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px 0');
    var opts = [], pick = -1, lock = false;
    b.options.forEach(function (o) {
      var t = el('button', 'm2opt'); t.type = 'button';
      t.style.cssText = 'padding:6px;border:2px solid #c9bda6;border-radius:14px;background:#fff;cursor:pointer';
      t.appendChild(disc(o.k, o.j, 62));
      t.onclick = function () {
        if (lock) return;
        pick = o; opts.forEach(function (x) { x.t.style.borderColor = '#c9bda6'; });
        t.style.borderColor = '#7a4a1f';
        onChange();
      };
      opts.push({ t: t, o: o }); wrap.appendChild(t);
    });
    var col = box(host, 'display:flex;gap:10px;align-items:center;justify-content:center;margin:6px 0');
    col.appendChild(el('span', null, 'أُلَوِّنُ:'));
    var box2 = el('div', 'm2col');
    box2.style.cssText = 'display:flex;gap:2px';
    var parts = [];
    for (var i = 0; i < b.den; i++) {
      (function (k) {
        var p = el('button', null); p.type = 'button';
        p.style.cssText = 'width:22px;height:34px;border:2px solid #7a4a1f;border-radius:5px;background:#fff;cursor:pointer';
        p.onclick = function () {
          if (lock) return;
          p.dataset.on = p.dataset.on === '1' ? '' : '1';
          p.style.background = p.dataset.on === '1' ? '#7a4a1f' : '#fff';
          onChange();
        };
        parts.push(p); box2.appendChild(p);
      })(i);
    }
    col.appendChild(box2);
    function credit() {
      var good = pick && pick.k === b.den && pick.j === b.num;
      var n = parts.filter(function (p) { return p.dataset.on === '1'; }).length;
      return (good && n === b.num) ? 1 : 0;
    }
    return { el: host, credit: credit, answered: function () { return pick !== null; },
      mark: function () {
        lock = true;
        opts.forEach(function (x) {
          x.t.disabled = true;
          if (x.o.k === b.den && x.o.j === b.num) x.t.style.borderColor = '#2f8f4e';
        });
        parts.forEach(function (p, k) {
          p.disabled = true;
          p.style.background = k < b.num ? '#7a4a1f' : '#fff';
        });
        badge(host, credit() >= 1, 'الصَّوَابُ: ' + b.num + '/' + b.den);
      }, fix: function () { return ''; } };
  }

  /* les angles droits sur le parcours */
  function typeRangles(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var wrap = box(host, 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0');
    var marks = {}, lock = false, chips = [];
    (b.turns || []).forEach(function (t, i) {
      var lab = (b.lens && b.lens[i] != null) ? (b.lens[i] + '°') : ('∠' + (i + 1));
      var c = tapChip(lab, function () {
        if (lock) return;
        if (marks[i]) { delete marks[i]; paint(c, false); } else { marks[i] = 1; paint(c, true); }
        onChange();
      });
      chips.push({ c: c, i: i }); wrap.appendChild(c);
    });
    function want() { var w = []; (b.turns || []).forEach(function (t, i) { if (Math.abs(Math.abs(t) - 90) < 0.01) w.push(i); }); return w; }
    function credit() { return sameSet(Object.keys(marks).map(Number).sort(function (x, y) { return x - y; }), want()) ? 1 : 0; }
    return { el: host, credit: credit, answered: function () { return Object.keys(marks).length > 0; },
      mark: function () {
        lock = true;
        var w = want();
        chips.forEach(function (o) { o.c.disabled = true; paint(o.c, w.indexOf(o.i) >= 0); });
        badge(host, credit() >= 1, w.length ? 'الزَّوَايَا الْقَائِمَةُ: ' + w.map(function (i) { return i + 1; }).join(' · ') : 'لَا زَاوِيَةَ قَائِمَةً');
      }, fix: function () { return ''; } };
  }

  /* les points alignes */
  function typeLines(b, st, onChange) {
    var host = el('div', 'sh'); head(b, host);
    var NS = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 330 190'); s.setAttribute('width', '100%');
    s.style.cssText = 'display:block;max-width:330px;margin:8px auto;background:#fff;border:2px solid #e2d9c8;border-radius:12px';
    var taps = {}, lock = false, dots = [];
    (b.pts || []).forEach(function (p, i) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', 7);
      c.setAttribute('fill', '#fff'); c.setAttribute('stroke', '#7a4a1f'); c.setAttribute('stroke-width', '2.5');
      c.setAttribute('class', 'lpt'); c.style.cursor = 'pointer';
      c.onclick = function () {
        if (lock) return;
        if (taps[i]) { delete taps[i]; c.setAttribute('fill', '#fff'); } else { taps[i] = 1; c.setAttribute('fill', '#7a4a1f'); }
        onChange();
      };
      dots.push({ c: c, i: i }); s.appendChild(c);
    });
    host.appendChild(s);
    function credit() { return sameSet(Object.keys(taps).map(Number).sort(function (x, y) { return x - y; }), b.target.slice().sort(function (x, y) { return x - y; })) ? 1 : 0; }
    return { el: host, credit: credit, answered: function () { return Object.keys(taps).length > 0; },
      mark: function () {
        lock = true;
        dots.forEach(function (o) {
          var right = b.target.indexOf(o.i) >= 0;
          o.c.setAttribute('fill', right ? '#2f8f4e' : '#fff');
          o.c.setAttribute('stroke', right ? '#2f8f4e' : '#c9bda6');
        });
        badge(host, credit() >= 1, 'الصَّوَابُ: ' + b.target.map(function (i) { return i + 1; }).join(' · '));
      }, fix: function () { return ''; } };
  }

  var R = window.RAIDA_TYPES = window.RAIDA_TYPES || {};
  R['sheet-sum'] = function (b) {
    var host = el('div', 'sh');
    renderSummary({ title: b.q, svg: b.svg, lines: b.lines, id: b.id }, host);
    return { el: host, credit: function () { return 1; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };
  R['sheet-fill'] = sheetType(renderFill);
  R['sheet-mgroups'] = sheetType(renderGroups);
  R['sheet-barpart'] = sheetType(renderBar);
  R['sheet-fig'] = sheetType(renderFig);
  R['sheet-col'] = sheetType(renderCol);
  R['sheet-tab'] = sheetType(renderTab);
  R['sheet-yn'] = sheetType(renderYn);
  R['sheet-multiples'] = typeMultiples;
  R['sheet-seq'] = typeSeq;
  R['sheet-tab4'] = typeTab4;
  R['sheet-sqgrid'] = typeSqgrid;
  R['sheet-match2c'] = typeMatch2c;
  R['sheet-rangles'] = typeRangles;
  R['sheet-lines'] = typeLines;
})();
