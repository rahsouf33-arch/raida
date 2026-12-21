/* رائدة — Raida · maths visuals: column operations, number blocks,
   place value, number line, comparisons.                                   */
(function () {
  'use strict';
  var R = window.RAIDA_TYPES;
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function blocksSVG(n) {
    var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, x = 2, s = '';
    function sq(x, y, w, ht, c) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" fill="' + c +
        '" stroke="#243" stroke-width=".7"/>';
    }
    var i, k;
    for (i = 0; i < h; i++) {
      var px = x + (i % 3) * 54, py = 2 + Math.floor(i / 3) * 54;
      s += sq(px, py, 50, 50, '#4cb86a');
      for (k = 1; k < 10; k++) s += '<path d="M' + (px + k * 5) + ' ' + py + 'v50M' + px + ' ' + (py + k * 5) + 'h50" stroke="#243" stroke-width=".3"/>';
    }
    x += Math.min(h, 3) * 54 + 8;
    for (i = 0; i < t; i++) {
      s += sq(x, 2, 7, 50, '#e8554e');
      for (k = 1; k < 10; k++) s += '<path d="M' + x + ' ' + (2 + k * 5) + 'h7" stroke="#243" stroke-width=".3"/>';
      x += 10;
    }
    x += 6;
    for (i = 0; i < u; i++) s += sq(x + (i % 2) * 10, 2 + Math.floor(i / 2) * 10, 7, 7, '#ffd43b');
    var W = x + 22, Ht = h > 3 ? 108 : 56;
    return '<svg viewBox="0 0 ' + W + ' ' + Ht + '" width="' + Math.round(W * 1.4) + '" class="blocksvg" role="img" aria-label="تمثيل العدد">' + s + '</svg>';
  }

  /* ---------------- vertical operation ---------------- */
  R.vop = function (b, st, onChange) {
    var wrap = el('div', 'q-card-inner');
    var A = String(b.a), B = String(b.b), res = String(b.answer);
    var n = Math.max(A.length, B.length, res.length);
    var box = el('div', 'vop');
    box.dir = 'ltr';
    box.style.gridTemplateColumns = '34px repeat(' + n + ', 46px)';
    function cell(cls, txt) { return el('span', cls || 'c-d', txt == null ? '' : txt); }
    /* retenues : une case au-dessus de chaque colonne, sauf celle des unites */
    var carryRow = el('div', 'ln');
    var carryCells = [];
    var borrowCells = [];
    var isSub = (b.op === '\u2212' || b.op === '-');
    var newVal = null;
    if (isSub) {
      var paS = String(A).padStart(n, ' '), pbS = String(B).padStart(n, ' ');
      newVal = new Array(n);
      var bo = 0;
      for (var iS = n - 1; iS >= 0; iS--) {
        var dA = paS[iS].trim() === '' ? 0 : +paS[iS];
        var dB = pbS[iS].trim() === '' ? 0 : +pbS[iS];
        var v = dA - bo;
        if (v < dB) { v += 10; bo = 1; } else { bo = 0; }
        newVal[iS] = { was: dA, now: v, changed: v !== dA };
      }
    }
    carryRow.appendChild(cell('c-sign'));
    for (var c = 0; c < n; c++) {
      if (isSub) {
        var nb = el('input', 'borrow-box');
        nb.inputMode = 'numeric';
        nb.maxLength = 2;
        nb.dir = 'ltr';
        nb.setAttribute('aria-label', 'احتفاظ');
        borrowCells.push(nb);
        carryRow.appendChild(nb);
      } else if (c < n - 1) {
        var cr = el('input', 'carry carry-circle');
        carryCells[c] = cr;
        cr.inputMode = 'numeric';
        cr.maxLength = 2;
        cr.setAttribute('aria-label', 'احتفاظ');
        cr.title = 'الاحتفاظ (اختياري)';
        carryRow.appendChild(cr);
      } else {
        carryRow.appendChild(cell('c-d'));
      }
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
      /* c'est l'eleve qui barre le chiffre, en rouge, d'une touche */
      Array.prototype.forEach.call(lineA.children, function (node, idx) {
        if (idx === 0) return;
        if (!String(node.textContent || '').trim()) return;
        node.classList.add('c-tap');
        node.setAttribute('role', 'button');
        node.title = 'اضغط لشطب الرقم';
        node.onclick = function () { node.classList.toggle('struck'); };
      });
    }
    box.appendChild(lineA);
    box.appendChild(line(B, b.op === '+' ? '+' : '\u2212'));
    box.appendChild(el('div', 'c-rule'));
    var ansLine = el('div', 'ln');
    ansLine.appendChild(cell('c-sign'));
    var digits = [];
    var paddedRes = res.padStart(n, ' ');
    for (var i2 = 0; i2 < n; i2++) {
      if (paddedRes[i2].trim() === '') {
        ansLine.appendChild(cell('c-d'));
      } else {
        var inp = el('input', 'c-in');
        inp.inputMode = 'numeric';
        inp.maxLength = 1;
        inp.dir = 'ltr';
        inp.setAttribute('aria-label', 'رقم النتيجة ' + (i2 + 1));
        inp.dataset.pos = i2;
        inp.oninput = function () { onChange(); };
        digits.push(inp);
        ansLine.appendChild(inp);
      }
    }
    box.appendChild(ansLine);
    wrap.appendChild(box);
    /* la retenue se lit dans la colonne qui la recoit : celle de droite
       produit, celle de gauche l'ecrit. */
    var cin = new Array(n);
    var isAdd = b.op !== '\u2212' && b.op !== '-';
    if (isAdd) {
      var pa = String(A).padStart(n, ' '), pb = String(B).padStart(n, ' ');
      var cy = 0;
      for (var i3 = n - 1; i3 >= 0; i3--) {
        cin[i3] = cy;
        var da = pa[i3].trim() === '' ? 0 : +pa[i3];
        var db = pb[i3].trim() === '' ? 0 : +pb[i3];
        cy = (da + db + cy) >= 10 ? 1 : 0;
      }
    }
    function carriesOk() {
      if (!isAdd || !carryCells.length) return true;
      for (var i4 = 0; i4 < n - 1; i4++) {
        var want = cin[i4] ? '1' : '';
        var node = carryCells[i4];
        var got = node ? String(node.value).replace(/\D/g, '') : '';
        if (got !== want) return false;
      }
      return true;
    }
    function joined() { return digits.map(function (d) { return d.value.replace(/\D/g, ''); }).join(''); }
    var inst = {
      el: wrap,
      credit: function () {
        var v = joined();
        if (!v) return 0;
        /* les cases de retenue sont facultatives */
        return v === res.replace(/\s/g, '') ? 1 : 0;
      },
      answered: function () { return joined().length > 0; },
      mark: function () {
        digits.forEach(function (d) { d.disabled = true; });
        var ok = joined() === res.replace(/\s/g, '');
        box.classList.add(ok ? 'ok' : 'no');
        if (!ok) digits.forEach(function (d, i) { d.value = res.replace(/\s/g, '')[i] || ''; });
        carryCells.forEach(function (node) { if (node) node.disabled = true; });
        borrowCells.forEach(function (node) { if (node) node.disabled = true; });
      },
      fix: function () { return joined() === res.replace(/\s/g, '') ? '' : 'النتيجة: ' + res; }
    };
    return R.numUI(inst, [{ inputs: digits, answer: res.replace(/\s/g, '') }], st, onChange);
  };

  /* ---------------- number representation ---------------- */
  R.blocks = function (b, st, onChange) {
    var wrap = el('div');
    var holder = el('div', 'center');
    holder.innerHTML = blocksSVG(b.n);
    wrap.appendChild(holder);
    if (b.mode === 'split') {
      var row = el('div', 'eq-row');
      row.style.justifyContent = 'center';
      var h = Math.floor(b.n / 100), t = Math.floor(b.n / 10) % 10, u = b.n % 10;
      var labels = ['مئات', 'عشرات', 'وحدات'];
      var inputs = [];
      [h, t, u].forEach(function (v, i) {
        var inp = el('input', 'blank-in ltr');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.style.width = '64px';
        inp.oninput = function () { onChange(); };
        inputs.push(inp);
        row.appendChild(inp);
        row.appendChild(el('span', null, labels[i]));
      });
      wrap.appendChild(row);
      var instS = {
        el: wrap,
        credit: function () {
          var good = 0;
          [h, t, u].forEach(function (v, i) { if (inputs[i].value.trim() === String(v)) good++; });
          return good / 3;
        },
        answered: function () { return inputs.some(function (i) { return i.value.trim(); }); },
        mark: function () { inputs.forEach(function (i) { i.disabled = true; }); },
        fix: function () { return 'العدد: ' + b.n; }
      };
      return R.numUI(instS, [{ inputs: inputs, answer: String(b.n) }], st, onChange);
    }
    if (b.mode === 'choice') {
      var opts = el('div', 'opts');
      var chosen = null;
      R.shuffle(b.options).forEach(function (o) {
        var btn = el('button', 'opt ltr', String(o));
        btn.type = 'button';
        btn.dataset.value = String(o);
        btn.onclick = function () {
          if (st.locked) return;
          chosen = String(o);
          Array.prototype.forEach.call(opts.children, function (c) { c.classList.toggle('sel', c === btn); });
          onChange();
        };
        opts.appendChild(btn);
      });
      wrap.appendChild(opts);
      return {
        el: wrap,
        credit: function () { return chosen === String(b.n) ? 1 : 0; },
        answered: function () { return chosen != null; },
        mark: function () {
          Array.prototype.forEach.call(opts.children, function (c) {
            c.disabled = true;
            if (c.dataset.value === String(b.n)) c.classList.add('ok');
            else if (c.classList.contains('sel')) c.classList.add('no');
          });
        },
        fix: function () { return chosen === String(b.n) ? '' : 'العدد: ' + b.n; }
      };
    }
    var inp1 = el('input', 'blank-in ltr');
    inp1.type = 'text';
    inp1.inputMode = 'numeric';
    inp1.style.width = '130px';
    inp1.oninput = function () { onChange(); };
    var holder = el('div', 'center');
    holder.appendChild(inp1);
    wrap.appendChild(holder);
    var instW = {
      el: wrap,
      credit: function () { return inp1.value.trim() === String(b.n) ? 1 : 0; },
      answered: function () { return !!inp1.value.trim(); },
      mark: function () { inp1.disabled = true; inp1.classList.add(inp1.value.trim() === String(b.n) ? 'ok' : 'no'); if (inp1.value.trim() !== String(b.n)) inp1.value = b.n; },
      fix: function () { return inp1.value === String(b.n) ? '' : 'العدد: ' + b.n; }
    };
    return R.numUI(instW, [{ inputs: [inp1], answer: String(b.n) }], st, onChange);
  };

  /* ---------------- place value of an underlined digit ---------------- */
  var NAMES = ['المئات', 'العشرات', 'الوحدات'];
  var VALUES = [100, 10, 1];
  R.place = function (b, st, onChange) {
    var wrap = el('div');
    var num = el('div', 'eq');
    num.style.fontSize = '1.7rem';
    num.style.textAlign = 'center';
    num.style.marginBottom = '8px';
    var str = String(b.n);
    num.innerHTML = str.split('').map(function (c, j) {
      return j === b.index ? '<span class="u-mark">' + c + '</span>' : c;
    }).join('');
    wrap.appendChild(num);
    var answer;
    if (b.mode === 'value') {
      var inp = el('input', 'blank-in ltr');
      inp.type = 'text';
      inp.inputMode = 'numeric';
      inp.oninput = function () { onChange(); };
      wrap.appendChild(el('div', 'muted center', 'قيمة الرقم المسطّر:'));
      wrap.appendChild(inp);
      var want = +str[b.index] * VALUES[b.index];
      answer = String(want);
      var instP = {
        el: wrap,
        credit: function () { return inp.value.trim() === answer ? 1 : 0; },
        answered: function () { return !!inp.value.trim(); },
        mark: function () { inp.disabled = true; inp.classList.add(inp.value.trim() === answer ? 'ok' : 'no'); if (inp.value.trim() !== answer) inp.value = answer; },
        fix: function () { return inp.value === answer ? '' : 'القيمة: ' + answer; }
      };
      return R.numUI(instP, [{ inputs: [inp], answer: answer }], st, onChange);
    }
    var opts = el('div', 'opts');
    var chosen = null;
    R.shuffle(NAMES).forEach(function (o) {
      var btn = el('button', 'opt', o);
      btn.type = 'button';
      btn.dataset.value = o;
      btn.onclick = function () {
        if (st.locked) return;
        chosen = o;
        Array.prototype.forEach.call(opts.children, function (c) { c.classList.toggle('sel', c === btn); });
        onChange();
      };
      opts.appendChild(btn);
    });
    wrap.appendChild(opts);
    answer = NAMES[b.index];
    return {
      el: wrap,
      credit: function () { return chosen === answer ? 1 : 0; },
      answered: function () { return chosen != null; },
      mark: function () {
        Array.prototype.forEach.call(opts.children, function (c) {
          c.disabled = true;
          if (c.dataset.value === answer) c.classList.add('ok');
          else if (c.classList.contains('sel')) c.classList.add('no');
        });
      },
      fix: function () { return chosen === answer ? '' : 'المرتبة: ' + answer; }
    };
  };

  /* ---------------- number line with blanks ---------------- */
  R.seqline = function (b, st, onChange) {
    var wrap = el('div', 'numline');
    var inputs = [];
    var count = b.count || 11;
    for (var i = 0; i < count; i++) {
      var v = b.start + i * b.step;
      if (b.blanks.indexOf(i) >= 0) {
        var inp = el('input', 'blank-in ltr');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.style.width = '64px';
        inp.dataset.v = String(v);
        inp.oninput = function () { onChange(); };
        inputs.push(inp);
        wrap.appendChild(inp);
      } else {
        wrap.appendChild(el('span', null, String(v)));
      }
      if (i < count - 1) wrap.appendChild(el('span', 'muted', '—'));
    }
    var instL = {
      el: wrap,
      credit: function () {
        var good = 0;
        inputs.forEach(function (inp) { if (inp.value.trim() === inp.dataset.v) good++; });
        return good / inputs.length;
      },
      answered: function () { return inputs.some(function (i) { return i.value.trim(); }); },
      mark: function () {
        inputs.forEach(function (inp) {
          inp.disabled = true;
          inp.classList.add(inp.value.trim() === inp.dataset.v ? 'ok' : 'no');
          if (inp.value.trim() !== inp.dataset.v) inp.value = inp.dataset.v;
        });
      },
      fix: function () { return 'الأعداد الناقصة: ' + inputs.map(function (i) { return i.dataset.v; }).join(' · '); }
    };
    return R.numUI(instL, inputs.map(function (inp) {
      return { inputs: [inp], answer: String(inp.dataset.v) };
    }), st, onChange);
  };

  /* ---------------- comparison ---------------- */
  R.compare = function (b, st, onChange) {
    if (b.mode === 'sign' && R.cmpmiddle) return R.cmpmiddle(b, st, onChange);
    var wrap = el('div');
    var eq = el('div', 'eq');
    eq.style.textAlign = 'center';
    eq.style.fontSize = '1.5rem';
    eq.textContent = b.left + '  ' + (b.mode === 'sign' ? '؟' : '…') + '  ' + b.right;
    wrap.appendChild(eq);
    var opts = el('div', 'opts');
    var list, answer;
    if (b.mode === 'sign') {
      list = ['<', '=', '>'];
      answer = b.left < b.right ? '<' : b.left > b.right ? '>' : '=';
    } else if (b.mode === 'bigger') {
      list = [String(b.left), String(b.right), 'متساويان'];
      answer = b.left > b.right ? String(b.left) : b.right > b.left ? String(b.right) : 'متساويان';
    } else {
      list = [String(b.left), String(b.right), 'متساويان'];
      answer = b.left < b.right ? String(b.left) : b.right < b.left ? String(b.right) : 'متساويان';
    }
    if (b.mode !== 'sign') {
      var qq = el('div', 'muted center', b.mode === 'bigger' ? 'أيُّهما أكبر؟' : 'أيُّهما أصغر؟');
      wrap.appendChild(qq);
    }
    var chosen = null;
    list.forEach(function (o) {
      var btn = el('button', 'opt', o);
      btn.type = 'button';
      btn.dir = 'ltr';
      btn.dataset.value = o;
      btn.onclick = function () {
        if (st.locked) return;
        chosen = o;
        Array.prototype.forEach.call(opts.children, function (c) { c.classList.toggle('sel', c === btn); });
        onChange();
      };
      opts.appendChild(btn);
    });
    wrap.appendChild(opts);
    return {
      el: wrap,
      credit: function () { return chosen === answer ? 1 : 0; },
      answered: function () { return chosen != null; },
      mark: function () {
        Array.prototype.forEach.call(opts.children, function (c) {
          c.disabled = true;
          if (c.dataset.value === answer) c.classList.add('ok');
          else if (c.classList.contains('sel')) c.classList.add('no');
        });
      },
      fix: function () { return chosen === answer ? '' : 'الجواب: ' + answer; }
    };
  };
})();

/* ---------------- poser une opération (placer les nombres puis calculer) --- */
(function () {
  var R = window.RAIDA_TYPES;
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  R.vsetup = function (b, st, onChange) {
    var wrap = el('div');
    var n = 3;
    var A = String(b.a).padStart(n, ' ');
    var B = String(b.b).padStart(n, ' ');
    var Res = String(b.answer).padStart(n, ' ');
    var grid = el('div', 'vop');
    grid.dir = 'ltr';
    var rows = {};
    function row(cls, label) {
      var ln = el('div', 'ln');
      var sg = el('span', null, label || '');
      sg.style.width = '34px';
      sg.style.textAlign = 'center';
      ln.appendChild(sg);
      var inputs = [];
      for (var i = 0; i < n; i++) {
        var inp = el('input');
        inp.inputMode = 'numeric';
        inp.maxLength = 1;
        inp.setAttribute('aria-label', 'رقم');
        inp.oninput = function () { onChange(); };
        inputs.push(inp);
        ln.appendChild(inp);
      }
      return { ln: ln, inputs: inputs };
    }
    var carry = el('div', 'ln');
    var cl = el('span', 'carry-lbl', 'الاحتفاظ');
    cl.style.width = '34px';
    cl.style.fontSize = '.6rem';
    carry.appendChild(cl);
    for (var c = 0; c < n; c++) {
      if (c < n - 1) {
        var cr = el('input', 'carry');
        cr.inputMode = 'numeric';
        cr.maxLength = 2;
        carry.appendChild(cr);
      } else {
        var sp2 = el('span');
        sp2.style.width = '34px';
        carry.appendChild(sp2);
      }
    }
    grid.appendChild(carry);
    rows.a = row('ra');
    rows.b = row('rb', b.op === '+' ? '+' : '−');
    rows.b.ln.style.borderTop = '3px solid currentColor';
    rows.b.ln.style.paddingTop = '4px';
    rows.r = row('rr');
    rows.r.ln.style.borderTop = '3px solid currentColor';
    rows.r.ln.style.paddingTop = '4px';
    grid.appendChild(rows.a.ln);
    grid.appendChild(rows.b.ln);
    grid.appendChild(rows.r.ln);
    wrap.appendChild(grid);
    function digits(inputs) {
      return inputs.map(function (i) { return i.value.replace(/\D/g, ''); }).join('');
    }
    function allOk() {
      return digits(rows.a.inputs) === String(b.a) &&
        digits(rows.b.inputs) === String(b.b) &&
        digits(rows.r.inputs) === String(b.answer);
    }
    if (window.RAIDA_NUMPAD === false) {
      String(b.a).padStart(n, ' ').split('').forEach(function (d, i) { rows.a.inputs[i].value = d.trim(); rows.a.inputs[i].disabled = true; });
      String(b.b).padStart(n, ' ').split('').forEach(function (d, i) { rows.b.inputs[i].value = d.trim(); rows.b.inputs[i].disabled = true; });
    }
    var instV = {
      el: wrap,
      credit: function () { return allOk() ? 1 : 0; },
      answered: function () {
        return [].concat(rows.a.inputs, rows.b.inputs, rows.r.inputs).some(function (i) { return i.value; });
      },
      mark: function () {
        rows.a.inputs.forEach(function (inp, i) { inp.disabled = true; inp.value = String(b.a).padStart(n, ' ')[i].trim(); });
        rows.b.inputs.forEach(function (inp, i) { inp.disabled = true; inp.value = String(b.b).padStart(n, ' ')[i].trim(); });
        rows.r.inputs.forEach(function (inp, i) { inp.disabled = true; inp.value = String(b.answer).padStart(n, ' ')[i].trim(); });
        grid.classList.add(allOk() ? 'ok' : 'no');
      },
      fix: function () { return allOk() ? '' : 'الجواب: ' + b.a + ' ' + (b.op === '+' ? '+' : '−') + ' ' + b.b + ' = ' + b.answer; }
    };
    return R.numUI(instV, [{ inputs: rows.r.inputs, answer: String(b.answer) }], st, onChange);
  };

  /* ---------------- compteur (dessiner n carrés) ---------------- */
  R.counter = function (b, st, onChange) {
    var wrap = el('div');
    st.n = st.n || 0;
    var row = el('div', 'row');
    var minus = el('button', 'chip', '−');
    minus.type = 'button';
    var plus = el('button', 'chip', '+');
    plus.type = 'button';
    var val = el('div', 'center');
    val.style.fontWeight = '900';
    val.style.fontSize = '1.4rem';
    var squares = el('div', 'row');
    squares.style.flexWrap = 'wrap';
    function paint() {
      val.textContent = st.n;
      squares.innerHTML = '';
      for (var i = 0; i < st.n; i++) {
        var sq = el('span');
        sq.style.cssText = 'width:22px;height:22px;border:2px solid var(--accent);border-radius:5px;display:inline-block;margin:2px';
        squares.appendChild(sq);
      }
      onChange();
    }
    minus.onclick = function () { st.n = Math.max(0, st.n - 1); paint(); };
    plus.onclick = function () { st.n = Math.min(20, st.n + 1); paint(); };
    row.appendChild(minus);
    row.appendChild(val);
    row.appendChild(plus);
    wrap.appendChild(row);
    wrap.appendChild(squares);
    paint();
    return {
      el: wrap,
      credit: function () { return st.n === b.answer ? 1 : 0; },
      answered: function () { return st.n > 0; },
      mark: function () { minus.disabled = true; plus.disabled = true; val.style.color = st.n === b.answer ? 'var(--ok)' : 'var(--no)'; },
      fix: function () { return st.n === b.answer ? '' : 'المطلوب: ' + b.answer; }
    };
  };

  /* ================= number line: fill the missing cards ================= */
  /* b = {t:'nline', from, to, step, given:[...], prompt}                     */
  R.nline = function (b, st, onChange) {
    var wrap = el('div', 'nl');
    var vals = [];
    for (var v = b.from; v <= b.to + 1e-9; v += b.step) vals.push(Math.round(v * 1000) / 1000);
    var given = (b.given || []).map(String);
    var inputs = [];
    var axis = el('div', 'nl-axis');
    var row = el('div', 'nl-row');
    vals.forEach(function (num, i) {
      var col = el('div', 'nl-col');
      var card = el('div', 'nl-slot');
      if (given.indexOf(String(num)) >= 0) {
        card.classList.add('nl-print');
        card.textContent = String(num);
      } else {
        var inp = el('input', 'nl-in');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.dir = 'ltr';
        inp.dataset.v = String(num);
        inp.setAttribute('aria-label', 'عدد ناقص');
        inp.oninput = function () { onChange(); };
        inputs.push(inp);
        card.appendChild(inp);
      }
      var tick = el('div', 'nl-tick' + (i === 0 || i === vals.length - 1 ? ' nl-end' : ''));
      var lab = el('div', 'nl-lab');
      col.appendChild(card);
      col.appendChild(tick);
      col.appendChild(lab);
      row.appendChild(col);
    });
    wrap.appendChild(axis);
    wrap.appendChild(row);
    function inset() {
      var half = 50 / Math.max(1, vals.length);
      axis.style.left = half + '%';
      axis.style.right = half + '%';
    }
    inset();
    function norm(x) { return String(x).replace(/\s|\u066b/g, '').replace(/^\+/, ''); }
    var inst = {
      el: wrap,
      credit: function () {
        if (!inputs.length) return 0;
        var good = 0;
        inputs.forEach(function (inp) { if (norm(inp.value) === norm(inp.dataset.v)) good++; });
        return good / inputs.length;
      },
      answered: function () { return inputs.some(function (i) { return String(i.value).trim() !== ''; }); },
      mark: function () {
        inputs.forEach(function (inp) {
          var ok = norm(inp.value) === norm(inp.dataset.v);
          inp.disabled = true;
          inp.classList.add(ok ? 'ok' : 'no');
          if (!ok) inp.value = inp.dataset.v;
        });
      },
      fix: function () {
        return 'الأعداد الناقصة: ' + inputs.map(function (i) { return i.dataset.v; }).join(' · ');
      }
    };
    return R.numUI(inst, inputs.map(function (inp) {
      return { inputs: [inp], answer: String(inp.dataset.v) };
    }), st, onChange);
  };

  /* ============ number line: draw a line from each number to its place === */
  /* b = {t:'nline-match', from, to, step, cards:[27,25,32,39], labels:[20,30,40]} */
  R.nlmatch = function (b, st, onChange) {
    var NS = 'http://www.w3.org/2000/svg';
    function svgEl(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    var wrap = el('div', 'nlm');
    st.pairs = st.pairs || {};
    var vals = [];
    for (var v = b.from; v <= b.to + 1e-9; v += b.step) vals.push(Math.round(v * 1000) / 1000);
    var labels = (b.labels || []).map(String);
    var cards = (b.cards || []).slice();
    var box = el('div', 'nlm-box');
    var top = el('div', 'nlm-cards');
    var cardBtns = {};
    cards.forEach(function (num) {
      var btn = el('button', 'nlm-card', String(num));
      btn.type = 'button';
      btn.dataset.v = String(num);
      btn.onclick = function () {
        if (st.locked) return;
        wrap.dataset.pick = String(num);
        Object.keys(cardBtns).forEach(function (k) { cardBtns[k].classList.toggle('pick', k === String(num)); });
      };
      cardBtns[String(num)] = btn;
      top.appendChild(btn);
    });
    box.appendChild(top);
    var line = el('div', 'nl nl-sm');
    var axis = el('div', 'nl-axis');
    var row = el('div', 'nl-row');
    var targets = {};
    vals.forEach(function (num, i) {
      var col = el('div', 'nl-col');
      col.appendChild(el('div', 'nl-slot nl-empty'));
      var tick = el('div', 'nl-tick' + (i === 0 || i === vals.length - 1 ? ' nl-end' : ''));
      tick.dataset.v = String(num);
      tick.onclick = function () {
        if (st.locked) return;
        var picked = wrap.dataset.pick;
        if (!picked) return;
        Object.keys(st.pairs).forEach(function (k) { if (String(st.pairs[k]) === String(num)) delete st.pairs[k]; });
        st.pairs[picked] = String(num);
        wrap.dataset.pick = '';
        Object.keys(cardBtns).forEach(function (k) { cardBtns[k].classList.remove('pick'); });
        drawAll();
        onChange();
      };
      targets[String(num)] = tick;
      var lab = el('div', 'nl-lab');
      if (labels.indexOf(String(num)) >= 0) lab.textContent = String(num);
      col.appendChild(tick);
      col.appendChild(lab);
      row.appendChild(col);
    });
    line.appendChild(axis);
    line.appendChild(row);
    var half = 50 / Math.max(1, vals.length);
    axis.style.left = half + '%';
    axis.style.right = half + '%';
    box.appendChild(line);
    var over = svgEl('svg', { 'class': 'nlm-arrows' });
    box.appendChild(over);
    wrap.appendChild(box);
    function drawAll() {
      var bb = box.getBoundingClientRect();
      over.setAttribute('viewBox', '0 0 ' + Math.max(1, bb.width) + ' ' + Math.max(1, bb.height));
      while (over.firstChild) over.removeChild(over.firstChild);
      Object.keys(cardBtns).forEach(function (k) { cardBtns[k].classList.remove('linked'); });
      Object.keys(st.pairs).forEach(function (num) {
        var btn = cardBtns[num], tg = targets[String(st.pairs[num])];
        if (!btn || !tg) return;
        var r1 = btn.getBoundingClientRect(), r2 = tg.getBoundingClientRect();
        var x1 = r1.left + r1.width / 2 - bb.left, y1 = r1.bottom - bb.top;
        var x2 = r2.left + r2.width / 2 - bb.left, y2 = r2.top - bb.top;
        over.appendChild(svgEl('line', {
          x1: x1, y1: y1, x2: x2, y2: y2,
          stroke: '#0f2a5c', 'stroke-width': 3, 'stroke-linecap': 'round'
        }));
        over.appendChild(svgEl('circle', { cx: x2, cy: y2, r: 4.5, fill: '#0f2a5c' }));
        btn.classList.add('linked');
      });
    }
    setTimeout(drawAll, 30);
    window.addEventListener('resize', drawAll);
    return {
      el: wrap,
      credit: function () {
        if (!cards.length) return 0;
        var good = 0;
        cards.forEach(function (num) {
          if (String(st.pairs[String(num)]) === String(num)) good++;
        });
        return good / cards.length;
      },
      answered: function () { return Object.keys(st.pairs).length > 0; },
      mark: function () {
        st.locked = true;
        cards.forEach(function (num) {
          var btn = cardBtns[String(num)];
          btn.disabled = true;
          btn.classList.add(String(st.pairs[String(num)]) === String(num) ? 'ok' : 'no');
        });
        drawAll();
      },
      fix: function () { return 'كل عدد كيتوصل بموضعه فالمستقيم.'; }
    };
  };

  /* ================== number line: write the jump on the arc ============ */
  /* b = {t:'nljump', from, to, step, at, answer, labels:[...]}             */
  R.nljump = function (b, st, onChange) {
    var NS = 'http://www.w3.org/2000/svg';
    function svgEl(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    var wrap = el('div', 'nlj');
    var vals = [];
    for (var v = b.from; v <= b.to + 1e-9; v += b.step) vals.push(Math.round(v * 1000) / 1000);
    var i0 = vals.indexOf(b.at);
    if (i0 < 0) i0 = 0;
    var i1 = Math.min(i0 + 1, vals.length - 1);
    var labels = (b.labels || []).map(String);
    var box = el('div', 'nlj-box');
    var line = el('div', 'nl nl-sm');
    var axis = el('div', 'nl-axis');
    var row = el('div', 'nl-row');
    var ticks = [];
    vals.forEach(function (num, i) {
      var col = el('div', 'nl-col');
      col.appendChild(el('div', 'nl-slot nl-empty'));
      var tick = el('div', 'nl-tick' + (i === i0 || i === i1 ? ' nl-jump' : '') + (i === 0 || i === vals.length - 1 ? ' nl-end' : ''));
      ticks.push(tick);
      col.appendChild(tick);
      var lab = el('div', 'nl-lab');
      if (labels.length ? labels.indexOf(String(num)) >= 0 : true) lab.textContent = String(num);
      col.appendChild(lab);
      row.appendChild(col);
    });
    line.appendChild(axis);
    line.appendChild(row);
    var halfJ = 50 / Math.max(1, vals.length);
    axis.style.left = halfJ + '%';
    axis.style.right = halfJ + '%';
    box.appendChild(line);
    var over = svgEl('svg', { 'class': 'nlj-over' });
    box.appendChild(over);
    var card = el('div', 'nl-slot nlj-card');
    var inp = el('input', 'nl-in nlj-in');
    inp.type = 'text';
    inp.inputMode = 'text';
    inp.dir = 'ltr';
    inp.setAttribute('aria-label', '\u0642\u064a\u0645\u0629 \u0627\u0644\u0642\u0641\u0632\u0629');
    inp.placeholder = '\u061f';
    inp.oninput = function () { onChange(); };
    card.appendChild(inp);
    box.appendChild(card);
    wrap.appendChild(box);
    function layout() {
      if (!ticks[i0] || !ticks[i1]) return;
      var bb = box.getBoundingClientRect();
      var r0 = ticks[i0].getBoundingClientRect(), r1 = ticks[i1].getBoundingClientRect();
      var x0 = r0.left + r0.width / 2 - bb.left, x1 = r1.left + r1.width / 2 - bb.left;
      var yA = r0.top - bb.top;
      var arcH = 42, lift = 26;
      over.setAttribute('viewBox', '0 0 ' + Math.max(1, bb.width) + ' ' + Math.max(1, bb.height));
      over.style.width = bb.width + 'px';
      over.style.height = bb.height + 'px';
      while (over.firstChild) over.removeChild(over.firstChild);
      var mx = (x0 + x1) / 2;
      over.appendChild(svgEl('path', {
        d: 'M' + x0 + ' ' + yA + ' Q' + mx + ' ' + (yA - arcH * 2) + ' ' + x1 + ' ' + (yA - 6),
        fill: 'none', stroke: '#0f2a5c', 'stroke-width': 3, 'stroke-linecap': 'round'
      }));
      over.appendChild(svgEl('path', {
        d: 'M' + (x1 - 9) + ' ' + (yA - 14) + ' L' + x1 + ' ' + (yA - 5) + ' L' + (x1 - 10) + ' ' + (yA - 2),
        fill: 'none', stroke: '#0f2a5c', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      }));
      var cw = card.getBoundingClientRect().width || 58;
      card.style.left = Math.max(0, mx - cw / 2) + 'px';
      card.style.top = (yA - arcH - lift) + 'px';
    }
    setTimeout(layout, 40);
    window.addEventListener('resize', layout);
    function norm(x) { return String(x).replace(/\s/g, '').replace(/^\+/, '').replace(/\u066b/g, ''); }
    return {
      el: wrap,
      credit: function () { return norm(inp.value) === norm(b.answer) ? 1 : 0; },
      answered: function () { return String(inp.value).trim() !== ''; },
      mark: function () {
        var ok = norm(inp.value) === norm(b.answer);
        inp.disabled = true;
        inp.classList.add(ok ? 'ok' : 'no');
        if (!ok) inp.value = String(b.answer);
      },
      fix: function () { return '\u0627\u0644\u0642\u0641\u0632\u0629: ' + b.answer; }
    };
  };

})();

/* ---------------- poser une opération (placer les nombres puis calculer) --- */
(function () {
  var R = window.RAIDA_TYPES;
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  R.vsetup = function (b, st, onChange) {
    var wrap = el('div');
    var n = 3;
    var A = String(b.a).padStart(n, ' ');
    var B = String(b.b).padStart(n, ' ');
    var Res = String(b.answer).padStart(n, ' ');
    var grid = el('div', 'vop');
    grid.dir = 'ltr';
    var rows = {};
    function row(cls, label) {
      var ln = el('div', 'ln');
      var sg = el('span', null, label || '');
      sg.style.width = '34px';
      sg.style.textAlign = 'center';
      ln.appendChild(sg);
      var inputs = [];
      for (var i = 0; i < n; i++) {
        var inp = el('input');
        inp.inputMode = 'numeric';
        inp.maxLength = 1;
        inp.setAttribute('aria-label', 'رقم');
        inp.oninput = function () { onChange(); };
        inputs.push(inp);
        ln.appendChild(inp);
      }
      return { ln: ln, inputs: inputs };
    }
    var carry = el('div', 'ln');
    var cl = el('span', 'carry-lbl', 'الاحتفاظ');
    cl.style.width = '34px';
    cl.style.fontSize = '.6rem';
    carry.appendChild(cl);
    for (var c = 0; c < n; c++) {
      if (c < n - 1) {
        var cr = el('input', 'carry');
        cr.inputMode = 'numeric';
        cr.maxLength = 2;
        carry.appendChild(cr);
      } else {
        var sp2 = el('span');
        sp2.style.width = '34px';
        carry.appendChild(sp2);
      }
    }
    grid.appendChild(carry);
    rows.a = row('ra');
    rows.b = row('rb', b.op === '+' ? '+' : '−');
    rows.b.ln.style.borderTop = '3px solid currentColor';
    rows.b.ln.style.paddingTop = '4px';
    rows.r = row('rr');
    rows.r.ln.style.borderTop = '3px solid currentColor';
    rows.r.ln.style.paddingTop = '4px';
    grid.appendChild(rows.a.ln);
    grid.appendChild(rows.b.ln);
    grid.appendChild(rows.r.ln);
    wrap.appendChild(grid);
    function digits(inputs) {
      return inputs.map(function (i) { return i.value.replace(/\D/g, ''); }).join('');
    }
    function allOk() {
      return digits(rows.a.inputs) === String(b.a) &&
        digits(rows.b.inputs) === String(b.b) &&
        digits(rows.r.inputs) === String(b.answer);
    }
    if (window.RAIDA_NUMPAD === false) {
      String(b.a).padStart(n, ' ').split('').forEach(function (d, i) { rows.a.inputs[i].value = d.trim(); rows.a.inputs[i].disabled = true; });
      String(b.b).padStart(n, ' ').split('').forEach(function (d, i) { rows.b.inputs[i].value = d.trim(); rows.b.inputs[i].disabled = true; });
    }
    var instV = {
      el: wrap,
      credit: function () { return allOk() ? 1 : 0; },
      answered: function () {
        return [].concat(rows.a.inputs, rows.b.inputs, rows.r.inputs).some(function (i) { return i.value; });
      },
      mark: function () {
        rows.a.inputs.forEach(function (inp, i) { inp.disabled = true; inp.value = String(b.a).padStart(n, ' ')[i].trim(); });
        rows.b.inputs.forEach(function (inp, i) { inp.disabled = true; inp.value = String(b.b).padStart(n, ' ')[i].trim(); });
        rows.r.inputs.forEach(function (inp, i) { inp.disabled = true; inp.value = String(b.answer).padStart(n, ' ')[i].trim(); });
        grid.classList.add(allOk() ? 'ok' : 'no');
      },
      fix: function () { return allOk() ? '' : 'الجواب: ' + b.a + ' ' + (b.op === '+' ? '+' : '−') + ' ' + b.b + ' = ' + b.answer; }
    };
    return R.numUI(instV, [{ inputs: rows.r.inputs, answer: String(b.answer) }], st, onChange);
  };

  /* ---------------- compteur (dessiner n carrés) ---------------- */
  R.counter = function (b, st, onChange) {
    var wrap = el('div');
    st.n = st.n || 0;
    var row = el('div', 'row');
    var minus = el('button', 'chip', '−');
    minus.type = 'button';
    var plus = el('button', 'chip', '+');
    plus.type = 'button';
    var val = el('div', 'center');
    val.style.fontWeight = '900';
    val.style.fontSize = '1.4rem';
    var squares = el('div', 'row');
    squares.style.flexWrap = 'wrap';
    function paint() {
      val.textContent = st.n;
      squares.innerHTML = '';
      for (var i = 0; i < st.n; i++) {
        var sq = el('span');
        sq.style.cssText = 'width:22px;height:22px;border:2px solid var(--accent);border-radius:5px;display:inline-block;margin:2px';
        squares.appendChild(sq);
      }
      onChange();
    }
    minus.onclick = function () { st.n = Math.max(0, st.n - 1); paint(); };
    plus.onclick = function () { st.n = Math.min(20, st.n + 1); paint(); };
    row.appendChild(minus);
    row.appendChild(val);
    row.appendChild(plus);
    wrap.appendChild(row);
    wrap.appendChild(squares);
    paint();
    return {
      el: wrap,
      credit: function () { return st.n === b.answer ? 1 : 0; },
      answered: function () { return st.n > 0; },
      mark: function () { minus.disabled = true; plus.disabled = true; val.style.color = st.n === b.answer ? 'var(--ok)' : 'var(--no)'; },
      fix: function () { return st.n === b.answer ? '' : 'المطلوب: ' + b.answer; }
    };
  };

  /* ================= number line: fill the missing cards ================= */
  /* b = {t:'nline', from, to, step, given:[...], prompt}                     */
  R.nline = function (b, st, onChange) {
    var wrap = el('div', 'nl');
    var vals = [];
    for (var v = b.from; v <= b.to + 1e-9; v += b.step) vals.push(Math.round(v * 1000) / 1000);
    var given = (b.given || []).map(String);
    var inputs = [];
    var axis = el('div', 'nl-axis');
    var row = el('div', 'nl-row');
    vals.forEach(function (num, i) {
      var col = el('div', 'nl-col');
      var card = el('div', 'nl-slot');
      if (given.indexOf(String(num)) >= 0) {
        card.classList.add('nl-print');
        card.textContent = String(num);
      } else {
        var inp = el('input', 'nl-in');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.dir = 'ltr';
        inp.dataset.v = String(num);
        inp.setAttribute('aria-label', 'عدد ناقص');
        inp.oninput = function () { onChange(); };
        inputs.push(inp);
        card.appendChild(inp);
      }
      var tick = el('div', 'nl-tick' + (i === 0 || i === vals.length - 1 ? ' nl-end' : ''));
      var lab = el('div', 'nl-lab');
      col.appendChild(card);
      col.appendChild(tick);
      col.appendChild(lab);
      row.appendChild(col);
    });
    wrap.appendChild(axis);
    wrap.appendChild(row);
    function inset() {
      var half = 50 / Math.max(1, vals.length);
      axis.style.left = half + '%';
      axis.style.right = half + '%';
    }
    inset();
    function norm(x) { return String(x).replace(/\s|\u066b/g, '').replace(/^\+/, ''); }
    var inst = {
      el: wrap,
      credit: function () {
        if (!inputs.length) return 0;
        var good = 0;
        inputs.forEach(function (inp) { if (norm(inp.value) === norm(inp.dataset.v)) good++; });
        return good / inputs.length;
      },
      answered: function () { return inputs.some(function (i) { return String(i.value).trim() !== ''; }); },
      mark: function () {
        inputs.forEach(function (inp) {
          var ok = norm(inp.value) === norm(inp.dataset.v);
          inp.disabled = true;
          inp.classList.add(ok ? 'ok' : 'no');
          if (!ok) inp.value = inp.dataset.v;
        });
      },
      fix: function () {
        return 'الأعداد الناقصة: ' + inputs.map(function (i) { return i.dataset.v; }).join(' · ');
      }
    };
    return R.numUI(inst, inputs.map(function (inp) {
      return { inputs: [inp], answer: String(inp.dataset.v) };
    }), st, onChange);
  };

  /* ============ number line: draw a line from each number to its place === */
  /* b = {t:'nline-match', from, to, step, cards:[27,25,32,39], labels:[20,30,40]} */
  R.nlmatch = function (b, st, onChange) {
    var NS = 'http://www.w3.org/2000/svg';
    function svgEl(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    var wrap = el('div', 'nlm');
    st.pairs = st.pairs || {};
    var vals = [];
    for (var v = b.from; v <= b.to + 1e-9; v += b.step) vals.push(Math.round(v * 1000) / 1000);
    var labels = (b.labels || []).map(String);
    var cards = (b.cards || []).slice();
    var box = el('div', 'nlm-box');
    var top = el('div', 'nlm-cards');
    var cardBtns = {};
    cards.forEach(function (num) {
      var btn = el('button', 'nlm-card', String(num));
      btn.type = 'button';
      btn.dataset.v = String(num);
      btn.onclick = function () {
        if (st.locked) return;
        wrap.dataset.pick = String(num);
        Object.keys(cardBtns).forEach(function (k) { cardBtns[k].classList.toggle('pick', k === String(num)); });
      };
      cardBtns[String(num)] = btn;
      top.appendChild(btn);
    });
    box.appendChild(top);
    var line = el('div', 'nl nl-sm');
    var axis = el('div', 'nl-axis');
    var row = el('div', 'nl-row');
    var targets = {};
    vals.forEach(function (num, i) {
      var col = el('div', 'nl-col');
      col.appendChild(el('div', 'nl-slot nl-empty'));
      var tick = el('div', 'nl-tick' + (i === 0 || i === vals.length - 1 ? ' nl-end' : ''));
      tick.dataset.v = String(num);
      tick.onclick = function () {
        if (st.locked) return;
        var picked = wrap.dataset.pick;
        if (!picked) return;
        Object.keys(st.pairs).forEach(function (k) { if (String(st.pairs[k]) === String(num)) delete st.pairs[k]; });
        st.pairs[picked] = String(num);
        wrap.dataset.pick = '';
        Object.keys(cardBtns).forEach(function (k) { cardBtns[k].classList.remove('pick'); });
        drawAll();
        onChange();
      };
      targets[String(num)] = tick;
      var lab = el('div', 'nl-lab');
      if (labels.indexOf(String(num)) >= 0) lab.textContent = String(num);
      col.appendChild(tick);
      col.appendChild(lab);
      row.appendChild(col);
    });
    line.appendChild(axis);
    line.appendChild(row);
    var half = 50 / Math.max(1, vals.length);
    axis.style.left = half + '%';
    axis.style.right = half + '%';
    box.appendChild(line);
    var over = svgEl('svg', { 'class': 'nlm-arrows' });
    box.appendChild(over);
    wrap.appendChild(box);
    function drawAll() {
      var bb = box.getBoundingClientRect();
      over.setAttribute('viewBox', '0 0 ' + Math.max(1, bb.width) + ' ' + Math.max(1, bb.height));
      while (over.firstChild) over.removeChild(over.firstChild);
      Object.keys(cardBtns).forEach(function (k) { cardBtns[k].classList.remove('linked'); });
      Object.keys(st.pairs).forEach(function (num) {
        var btn = cardBtns[num], tg = targets[String(st.pairs[num])];
        if (!btn || !tg) return;
        var r1 = btn.getBoundingClientRect(), r2 = tg.getBoundingClientRect();
        var x1 = r1.left + r1.width / 2 - bb.left, y1 = r1.bottom - bb.top;
        var x2 = r2.left + r2.width / 2 - bb.left, y2 = r2.top - bb.top;
        over.appendChild(svgEl('line', {
          x1: x1, y1: y1, x2: x2, y2: y2,
          stroke: '#0f2a5c', 'stroke-width': 3, 'stroke-linecap': 'round'
        }));
        over.appendChild(svgEl('circle', { cx: x2, cy: y2, r: 4.5, fill: '#0f2a5c' }));
        btn.classList.add('linked');
      });
    }
    setTimeout(drawAll, 30);
    window.addEventListener('resize', drawAll);
    return {
      el: wrap,
      credit: function () {
        if (!cards.length) return 0;
        var good = 0;
        cards.forEach(function (num) {
          if (String(st.pairs[String(num)]) === String(num)) good++;
        });
        return good / cards.length;
      },
      answered: function () { return Object.keys(st.pairs).length > 0; },
      mark: function () {
        st.locked = true;
        cards.forEach(function (num) {
          var btn = cardBtns[String(num)];
          btn.disabled = true;
          btn.classList.add(String(st.pairs[String(num)]) === String(num) ? 'ok' : 'no');
        });
        drawAll();
      },
      fix: function () { return 'كل عدد كيتوصل بموضعه فالمستقيم.'; }
    };
  };


  /* ============ ordering chain: circles to cross out + a chain to fill === */
  /* b = {t:'chain', prompt, numbers:[...], first:327, dir:'<'}              */
  R.chain = function (b, st, onChange) {
    var wrap = el('div', 'chn');
    st.used = st.used || {};
    var nums = (b.numbers || []).slice();
    var dir = b.dir === '>' ? '>' : '<';
    var rest = nums.filter(function (n) { return n !== b.first; });
    rest.sort(function (a, c) { return dir === '<' ? a - c : c - a; });
    var circles = el('div', 'chn-circles');
    nums.forEach(function (n) {
      var c = el('button', 'chn-circle', String(n));
      c.type = 'button';
      c.dataset.v = String(n);
      if (st.used[String(n)]) c.classList.add('used');
      c.onclick = function () {
        if (st.locked) return;
        st.used[String(n)] = !st.used[String(n)];
        c.classList.toggle('used', !!st.used[String(n)]);
      };
      circles.appendChild(c);
    });
    wrap.appendChild(circles);
    var chain = el('div', 'chn-chain');
    chain.appendChild(el('span', 'chn-fixed', String(b.first)));
    var inputs = [];
    rest.forEach(function (n) {
      chain.appendChild(el('span', 'chn-sign', dir));
      var inp = el('input', 'chn-in');
      inp.type = 'text';
      inp.inputMode = 'numeric';
      inp.dir = 'ltr';
      inp.dataset.v = String(n);
      inp.setAttribute('aria-label', 'عدد');
      inp.oninput = function () { onChange(); };
      inputs.push(inp);
      chain.appendChild(inp);
    });
    wrap.appendChild(chain);
    function norm(x) { return String(x).replace(/\s|\u066b/g, ''); }
    var inst = {
      el: wrap,
      credit: function () {
        if (!inputs.length) return 0;
        var good = 0;
        inputs.forEach(function (i) { if (norm(i.value) === norm(i.dataset.v)) good++; });
        return good / inputs.length;
      },
      answered: function () { return inputs.some(function (i) { return String(i.value).trim() !== ''; }); },
      mark: function () {
        st.locked = true;
        inputs.forEach(function (i) {
          var ok = norm(i.value) === norm(i.dataset.v);
          i.disabled = true;
          i.classList.add(ok ? 'ok' : 'no');
          if (!ok) i.value = i.dataset.v;
        });
      },
      fix: function () { return '\u0627\u0644\u062a\u0631\u062a\u064a\u0628: ' + [b.first].concat(rest).join(' ' + dir + ' '); }
    };
    return R.numUI(inst, inputs.map(function (inp) {
      return { inputs: [inp], answer: String(inp.dataset.v) };
    }), st, onChange);
  };

  /* ============ ordering by a story: balances, biggest to smallest ======= */
  /* b = {t:'order', prompt, values:[...], dir:'>', pics:[...]}              */
  R.ordstory = function (b, st, onChange) {
    var wrap = el('div', 'ord');
    var vals = (b.values || []).slice();
    var dir = b.dir === '<' ? '<' : '>';
    var sorted = vals.slice().sort(function (a, c) { return dir === '<' ? a - c : c - a; });
    var pics = b.pics || ['\uD83E\uDDD2', '\uD83D\uDC66', '\uD83E\uDDD1', '\uD83D\uDC67', '\uD83D\uDC69'];
    var row = el('div', 'ord-figs');
    vals.forEach(function (v, i) {
      var col = el('div', 'ord-fig');
      col.appendChild(el('div', 'ord-ava', pics[i % pics.length]));
      col.appendChild(el('div', 'ord-val', String(v)));
      row.appendChild(col);
    });
    wrap.appendChild(row);
    var chain = el('div', 'ord-chain');
    var inputs = [];
    vals.forEach(function (v, i) {
      if (i) chain.appendChild(el('span', 'ord-sign', dir));
      var inp = el('input', 'ord-in');
      inp.type = 'text';
      inp.inputMode = 'numeric';
      inp.dir = 'ltr';
      inp.dataset.v = String(sorted[i]);
      inp.setAttribute('aria-label', 'عدد');
      inp.oninput = function () { onChange(); };
      inputs.push(inp);
      chain.appendChild(inp);
    });
    wrap.appendChild(chain);
    function norm(x) { return String(x).replace(/\s|\u066b/g, ''); }
    var inst = {
      el: wrap,
      credit: function () {
        if (!inputs.length) return 0;
        var good = 0;
        inputs.forEach(function (i) { if (norm(i.value) === norm(i.dataset.v)) good++; });
        return good / inputs.length;
      },
      answered: function () { return inputs.some(function (i) { return String(i.value).trim() !== ''; }); },
      mark: function () {
        st.locked = true;
        inputs.forEach(function (i) {
          var ok = norm(i.value) === norm(i.dataset.v);
          i.disabled = true;
          i.classList.add(ok ? 'ok' : 'no');
          if (!ok) i.value = i.dataset.v;
        });
      },
      fix: function () { return '\u0645\u0646 ' + (dir === '>' ? '\u0627\u0644\u0623\u0643\u0628\u0631' : '\u0627\u0644\u0623\u0635\u063a\u0631') + ': ' + sorted.join(' ' + dir + ' '); }
    };
    return R.numUI(inst, inputs.map(function (inp) {
      return { inputs: [inp], answer: String(inp.dataset.v) };
    }), st, onChange);
  };


  /* ============ shapes: pick the one that continues the sequence ======== */
  var SHAPES = {
    square: '<rect x="6" y="6" width="28" height="28" rx="3"/>',
    circle: '<circle cx="20" cy="20" r="15"/>',
    triangle: '<polygon points="20,5 35,34 5,34"/>',
    diamond: '<polygon points="20,4 36,20 20,36 4,20"/>',
    hexagon: '<polygon points="20,4 34,12 34,28 20,36 6,28 6,12"/>',
    pentagon: '<polygon points="20,4 35,16 29,34 11,34 5,16"/>',
    rect: '<rect x="3" y="12" width="34" height="16" rx="3"/>'
  };
  function shapeSvg(name, color, size) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 40 40');
    svg.setAttribute('width', size || 34);
    svg.setAttribute('height', size || 34);
    svg.setAttribute('class', 'shp');
    svg.innerHTML = '<g fill="' + (color || '#0f2a5c') + '" stroke="#0f2a5c" stroke-width="1.6">' +
      (SHAPES[name] || SHAPES.square) + '</g>';
    return svg;
  }
  function keyOf(o) { return o.s + '|' + String(o.c).toLowerCase(); }

  R.shapeseq = function (b, st, onChange) {
    var wrap = el('div', 'shq');
    var seq = b.seq || [];
    var row = el('div', 'shq-row');
    seq.forEach(function (o) {
      var cell = el('div', 'shq-cell');
      cell.appendChild(shapeSvg(o.s, o.c, 30));
      row.appendChild(cell);
    });
    var q = el('div', 'shq-cell shq-ask', '؟');
    row.appendChild(q);
    wrap.appendChild(row);
    var opts = el('div', 'shq-opts');
    var btns = [];
    (b.options || []).forEach(function (o) {
      var btn = el('button', 'shq-opt');
      btn.type = 'button';
      btn.dataset.k = keyOf(o);
      btn.appendChild(shapeSvg(o.s, o.c, 42));
      btn.onclick = function () {
        if (st.locked) return;
        st.pick = keyOf(o);
        btns.forEach(function (x) { x.classList.toggle('sel', x.dataset.k === st.pick); });
        onChange();
      };
      if (st.pick === keyOf(o)) btn.classList.add('sel');
      btns.push(btn);
      opts.appendChild(btn);
    });
    wrap.appendChild(opts);
    return {
      el: wrap,
      credit: function () { return st.pick === keyOf(b.answer) ? 1 : 0; },
      answered: function () { return !!st.pick; },
      mark: function () {
        st.locked = true;
        btns.forEach(function (x) {
          x.disabled = true;
          if (x.dataset.k === keyOf(b.answer)) x.classList.add('ok');
          else if (x.dataset.k === st.pick) x.classList.add('no');
        });
      },
      fix: function () { return '\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0647\u0648 \u0627\u0644\u0645\u062f\u0648\u0631 \u0628\u0627\u0644\u0623\u062e\u0636\u0631.'; }
    };
  };

  /* ============ shapes: draw the missing ones and colour them =========== */
  R.shapedraw = function (b, st, onChange) {
    var wrap = el('div', 'shq');
    st.cells = st.cells || {};
    var seq = b.seq || [];
    var blanks = b.blanks || 2;
    var row = el('div', 'shq-row');
    seq.forEach(function (o) {
      var cell = el('div', 'shq-cell');
      cell.appendChild(shapeSvg(o.s, o.c, 30));
      row.appendChild(cell);
    });
    var cells = [];
    for (var i = 0; i < blanks; i++) {
      var cell = el('div', 'shq-cell shq-blank');
      cell.dataset.i = String(i);
      cell.onclick = function () {
        if (st.locked) return;
        var idx = this.dataset.i;
        if (!st.pickS) return;
        st.cells[idx] = { s: st.pickS, c: st.pickC };
        paintCell(this, st.cells[idx]);
        onChange();
      };
      cells.push(cell);
      row.appendChild(cell);
    }
    wrap.appendChild(row);
    function paintCell(cell, o) {
      while (cell.firstChild) cell.removeChild(cell.firstChild);
      if (o) cell.appendChild(shapeSvg(o.s, o.c, 30));
      else cell.textContent = '؟';
    }
    cells.forEach(function (c) { paintCell(c, null); });
    var pal = el('div', 'shq-pal');
    var shapeBtns = [];
    var palNames = Array.isArray(b.paletteShapes) && b.paletteShapes.length
      ? b.paletteShapes.slice()
      : Object.keys(SHAPES);
    palNames.forEach(function (nm) {
      var btn = el('button', 'shq-opt shq-sm');
      btn.type = 'button';
      btn.dataset.s = nm;
      btn.appendChild(shapeSvg(nm, '#c9d3e0', 34));
      btn.onclick = function () {
        if (st.locked) return;
        st.pickS = nm;
        shapeBtns.forEach(function (x) { x.classList.toggle('sel', x.dataset.s === nm); });
        onChange();
      };
      shapeBtns.push(btn);
      pal.appendChild(btn);
    });
    var colRow = el('div', 'shq-pal shq-cols');
    var colBtns = [];
    (b.paletteColors || []).forEach(function (c) {
      var btn = el('button', 'shq-col');
      btn.type = 'button';
      btn.style.background = c;
      btn.dataset.c = c;
      btn.onclick = function () {
        if (st.locked) return;
        st.pickC = c;
        colBtns.forEach(function (x) { x.classList.toggle('sel', x.dataset.c === c); });
        onChange();
      };
      colBtns.push(btn);
      colRow.appendChild(btn);
    });
    wrap.appendChild(pal);
    wrap.appendChild(colRow);
    var want = (b.answer || []).map(keyOf);
    return {
      el: wrap,
      credit: function () {
        if (!want.length) return 0;
        var good = 0;
        want.forEach(function (k, i) {
          var got = st.cells[String(i)];
          if (got && keyOf(got) === k) good++;
        });
        return good / want.length;
      },
      answered: function () { return Object.keys(st.cells).length > 0; },
      mark: function () {
        st.locked = true;
        cells.forEach(function (cell, i) {
          var got = st.cells[String(i)];
          var ok = got && keyOf(got) === want[i];
          cell.classList.add(ok ? 'ok' : 'no');
          if (!ok && b.answer && b.answer[i]) paintCell(cell, b.answer[i]);
        });
      },
      fix: function () { return '\u0627\u0644\u0634\u0643\u0644\u0627\u0646 \u0627\u0644\u0646\u0627\u0642\u0635\u0627\u0646 \u0643\u0645\u0627 \u0641\u064a \u0627\u0644\u0646\u0645\u0648\u0630\u062c.'; }
    };
  };


  /* ============ vertical operation: les nombres sont poses, l'eleve calcule */
  R.vsetup = function (b, st, onChange) {
    return R.vop({ id: b.id, a: b.a, b: b.b, op: '+', answer: b.answer, prompt: b.prompt, points: b.points }, st, onChange);
  };

  /* ============ comparer : deux nombres, une case au milieu, 3 symboles === */
  R.cmpmiddle = function (b, st, onChange) {
    var wrap = el('div', 'cmp');
    var row = el('div', 'cmp-row');
    row.appendChild(el('span', 'cmp-num', String(b.left)));
    var box = el('div', 'cmp-box', '؟');
    row.appendChild(box);
    row.appendChild(el('span', 'cmp-num', String(b.right)));
    wrap.appendChild(row);
    var opts = el('div', 'cmp-opts');
    var btns = [];
    var answer = b.left < b.right ? '<' : b.left > b.right ? '>' : '=';
    ['<', '=', '>'].forEach(function (sym) {
      var btn = el('button', 'cmp-sym', sym);
      btn.type = 'button';
      btn.dir = 'ltr';
      btn.dataset.value = sym;
      btn.onclick = function () {
        if (st.locked) return;
        st.value = sym;
        box.textContent = sym;
        box.classList.add('filled');
        btns.forEach(function (x) { x.classList.toggle('sel', x === btn); });
        onChange();
      };
      btns.push(btn);
      opts.appendChild(btn);
    });
    wrap.appendChild(opts);
    return {
      el: wrap,
      credit: function () { return st.value === answer ? 1 : 0; },
      answered: function () { return st.value != null; },
      mark: function () {
        st.locked = true;
        btns.forEach(function (x) {
          x.disabled = true;
          if (x.dataset.value === answer) x.classList.add('ok');
          else if (x.dataset.value === st.value) x.classList.add('no');
        });
        box.textContent = answer;
        box.classList.add(answer === st.value ? 'ok' : 'no');
      },
      fix: function () { return st.value === answer ? '' : '\u0627\u0644\u0631\u0645\u0632: ' + answer; }
    };
  };

  /* ============ ordonner : les nombres donnes, puis des cases avec > ===== */
  R.ordslots = function (b, st, onChange) {
    var wrap = el('div', 'ords');
    var nums = (b.nums || []).map(String);
    var dir = b.dir === '<' ? '<' : '>';
    var sorted = nums.slice().sort(function (a, c) { return dir === '<' ? (+a) - (+c) : (+c) - (+a); });
    var line = el('div', 'ords-nums');
    nums.forEach(function (v, i) {
      if (i) line.appendChild(el('span', 'ords-dot', '\u00b7'));
      line.appendChild(el('span', 'ords-num', v));
    });
    wrap.appendChild(line);
    var row = el('div', 'ords-row');
    var inputs = [];
    nums.forEach(function (v, i) {
      if (i) row.appendChild(el('span', 'ords-sign', dir));
      var inp = el('input', 'ords-in');
      inp.type = 'text';
      inp.inputMode = 'numeric';
      inp.dir = 'ltr';
      inp.dataset.v = sorted[i];
      inp.setAttribute('aria-label', '\u0639\u062f\u062f');
      inp.oninput = function () { onChange(); };
      inputs.push(inp);
      row.appendChild(inp);
    });
    wrap.appendChild(row);
    function norm(x) { return String(x).replace(/\s|\u066b/g, ''); }
    var inst = {
      el: wrap,
      credit: function () {
        if (!inputs.length) return 0;
        var good = 0;
        inputs.forEach(function (i) { if (norm(i.value) === norm(i.dataset.v)) good++; });
        return good / inputs.length;
      },
      answered: function () { return inputs.some(function (i) { return String(i.value).trim() !== ''; }); },
      mark: function () {
        st.locked = true;
        inputs.forEach(function (i) {
          var ok = norm(i.value) === norm(i.dataset.v);
          i.disabled = true;
          i.classList.add(ok ? 'ok' : 'no');
          if (!ok) i.value = i.dataset.v;
        });
      },
      fix: function () { return '\u0627\u0644\u062a\u0631\u062a\u064a\u0628: ' + sorted.join(' ' + dir + ' '); }
    };
    return R.numUI(inst, inputs.map(function (inp) {
      return { inputs: [inp], answer: String(inp.dataset.v) };
    }), st, onChange);
  };

})();
