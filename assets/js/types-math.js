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
    var box = el('div', 'vop vop-n' + Math.min(n, 6));
    box.dir = 'ltr';
    box.style.gridTemplateColumns = 'var(--vops,34px) repeat(' + n + ', var(--vopw,46px))';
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
    box.appendChild(line(B, b.op === '+' ? '+' : (b.op === '\u00D7' || b.op === 'x' || b.op === '*') ? '\u00D7' : '\u2212'));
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
    var isAdd = b.op === '+';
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
      mark: function () { inp1.disabled = true; inp1.classList.add(inp1.value.trim() === String(b.n) ? 'ok' : 'no'); },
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
      var place = Math.max(0, Math.min(2, 3 - str.length + b.index));
      var want = +str[b.index] * VALUES[place];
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
    answer = NAMES[Math.max(0, Math.min(2, 3 - str.length + b.index))];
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

  /* ============ operation d'un probleme : un trou par element ============= */
  /* Reserve aux sections de problemes (RP) : le signe se choisit, l'eleve   */
  /* ecrit les deux nombres et le resultat. Les exercices ordinaires restent  */
  /* des items 'fill' avec l'operation imprimee, comme en 2.2.4.             */
  R.opwrite = function (b, st, onChange) {
    var wrap = el('div');
    function lat(v) {
      return String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);
      });
    }
    function canonSign(c) {
      c = String(c || '');
      if (/[+\uFF0B]/.test(c)) return '+';
      if (/[\u00D7xX*\u00B7]/.test(c)) return '\u00D7';
      if (/[\u00F7\/]/.test(c)) return '\u00F7';
      return '\u2212';
    }
    var P = (function () {
      var m = String(b.op_disp || b.op || '').match(/^\s*(\d+)\s*([^\d\s])\s*(\d+)\s*$/);
      if (m) return { a: m[1], sg: canonSign(m[2]), b: m[3] };
      return { a: '', sg: '\u2212', b: '' };
    })();
    /* la regle vient de la section, pas d'une liste d'items */
    var sec = window.RAIDA_SEC || null;
    var isProblem = false;
    if (sec) {
      if (/^\s*RP/i.test(String(sec.code || ''))) isProblem = true;
      else if (/\u0645\u0633\u0627\u0626\u0644|\u0645\u0633\u0623\u0644\u0629/.test(String(sec.title || ''))) isProblem = true;
    }
    function mk(cls, label, mode, val) {
      var inp = el('input', 'opw-in ' + cls);
      inp.type = 'text';
      inp.autocomplete = 'off';
      inp.inputMode = mode;
      inp.setAttribute('aria-label', label);
      inp.value = val == null ? '' : val;
      return inp;
    }
    function normNum(v) { return lat(v).replace(/\s/g, ''); }
    function normOp(v) {
      return lat(v).replace(/[\u2212\u2013\u2014\u2010\u2011\uFE63\uFF0D]/g, '-')
        .replace(/[\u00D7xX*\u00B7]/g, '\u00D7').replace(/[\u00F7\/]/g, '\u00F7')
        .replace(/\s+/g, '').replace(/^\+/, '');
    }
    function disp() { return b.op_disp || (P.a + ' ' + P.sg + ' ' + P.b); }
    function fixTxt() {
      /* LRI/PDI : l'expression s'affiche de gauche a droite dans un contexte RTL */
      return '\u0627\u0644\u0639\u0645\u0644\u064a\u0629: ' + '\u2066' + disp() + ' = ' + b.answer + '\u2069';
    }
    var inst;
    if (isProblem) {
      /* --- probleme : nombre, signe, nombre, =, resultat --- */
      var row = el('div', 'opw');
      row.dir = 'rtl';
      var n1 = mk('opw-n1', '\u0627\u0644\u0639\u062f\u062f \u0627\u0644\u0623\u0648\u0644', 'numeric', st.n1);
      var n2 = mk('opw-n2', '\u0627\u0644\u0639\u062f\u062f \u0627\u0644\u062b\u0627\u0646\u064a', 'numeric', st.n2);
      var ans = mk('opw-ans', '\u0627\u0644\u062c\u0648\u0627\u0628', 'numeric', st.ans);
      var sg = el('div', 'opw-sg' + (st.sg ? ' f' : ''), st.sg || '\u061F');
      sg.setAttribute('aria-label', '\u0627\u0644\u0625\u0634\u0627\u0631\u0629');
      n1.oninput = function () { st.n1 = n1.value; onChange(); };
      n2.oninput = function () { st.n2 = n2.value; onChange(); };
      ans.oninput = function () { st.ans = ans.value; onChange(); };
      row.appendChild(n1);
      row.appendChild(sg);
      row.appendChild(n2);
      row.appendChild(el('span', 'opw-eq', '='));
      row.appendChild(ans);
      wrap.appendChild(row);
      var taps = el('div', 'opw-taps');
      var tapM = el('button', 'opw-tap', '\u2212');
      var tapP = el('button', 'opw-tap', '+');
      tapM.type = 'button'; tapP.type = 'button';
      tapM.setAttribute('aria-label', '\u0646\u0627\u0642\u0635');
      tapP.setAttribute('aria-label', '\u0632\u0627\u0626\u062f');
      function paint() {
        sg.textContent = st.sg || '\u061F';
        if (st.sg) sg.classList.add('f'); else sg.classList.remove('f');
        if (st.sg === '\u2212') tapM.classList.add('sel'); else tapM.classList.remove('sel');
        if (st.sg === '+') tapP.classList.add('sel'); else tapP.classList.remove('sel');
      }
      function pick(c) {
        return function () {
          if (st.locked) return;
          st.sg = (st.sg === c) ? '' : c;
          paint();
          onChange();
        };
      }
      tapM.onclick = pick('\u2212');
      tapP.onclick = pick('+');
      taps.appendChild(tapM);
      taps.appendChild(tapP);
      wrap.appendChild(taps);
      function n1Ok() { return normNum(st.n1) === normNum(P.a); }
      function n2Ok() { return normNum(st.n2) === normNum(P.b); }
      function sgOk() { return (st.sg || '') === P.sg; }
      function ansOk() { return normNum(st.ans) === normNum(b.answer); }
      inst = {
        el: wrap,
        credit: function () { return (n1Ok() && sgOk() && n2Ok() && ansOk()) ? 1 : 0; },
        answered: function () {
          return !!String(st.sg || '').trim() && !!normNum(st.n1) && !!normNum(st.n2) && !!normNum(st.ans);
        },
        mark: function () {
          st.locked = true;
          [n1, n2, ans].forEach(function (i) { i.disabled = true; });
          tapM.disabled = true; tapP.disabled = true;
          n1.classList.add(n1Ok() ? 'ok' : 'no');
          n2.classList.add(n2Ok() ? 'ok' : 'no');
          ans.classList.add(ansOk() ? 'ok' : 'no');
          sg.classList.add(sgOk() ? 'ok' : 'no');
        },
        fix: fixTxt
      };
    }
    if (b.unit) wrap.appendChild(el('div', 'muted', b.unit));
    return inst;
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
    rows.b = row('rb', b.op === '+' ? '+' : (b.op === '×' || b.op === 'x') ? '×' : '−');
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
      fix: function () { return allOk() ? '' : 'الجواب: ' + b.a + ' ' + (b.op === '+' ? '+' : (b.op === '×' || b.op === 'x') ? '×' : '−') + ' ' + b.b + ' = ' + b.answer; }
    };
    return R.numUI(instV, [{ inputs: rows.r.inputs, answer: String(b.answer) }], st, onChange);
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
    R.onResize(wrap, layout);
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
  R.counter = function (b, st, onChange) {
    var wrap = el('div');
    var NS = 'http://www.w3.org/2000/svg';
    var isBalloon = b.shape === 'balloon';
    var groups = Array.isArray(b.groups) ? b.groups : null;
    var tens = !!b.tens;
    st.n = st.n || 0;
    function unit(c) {
      var d = el('span');
      d.style.cssText = 'width:15px;height:15px;border-radius:4px;display:inline-block;margin:2px;background:' + (c || 'transparent') +
        ';border:2px solid ' + (c ? 'rgba(0,0,0,.18)' : 'var(--accent)');
      return d;
    }
    function rod(c) {
      var sv = document.createElementNS(NS, 'svg');
      sv.setAttribute('viewBox', '0 0 16 78');
      sv.style.cssText = 'width:16px;height:78px;margin:0 3px 2px 0';
      var r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', 1); r.setAttribute('y', 1);
      r.setAttribute('width', 14); r.setAttribute('height', 76);
      r.setAttribute('rx', 3); r.setAttribute('fill', c);
      r.setAttribute('stroke', 'rgba(0,0,0,.2)'); r.setAttribute('stroke-width', '1');
      sv.appendChild(r);
      for (var i = 1; i < 10; i++) {
        var l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', 1); l.setAttribute('x2', 15);
        l.setAttribute('y1', i * 7.6); l.setAttribute('y2', i * 7.6);
        l.setAttribute('stroke', 'rgba(255,255,255,.6)'); l.setAttribute('stroke-width', '1');
        sv.appendChild(l);
      }
      return sv;
    }
    function balloon(c) {
      var sv = document.createElementNS(NS, 'svg');
      sv.setAttribute('viewBox', '0 0 26 42');
      sv.style.cssText = 'width:30px;height:48px;margin:0 2px';
      var body = document.createElementNS(NS, 'ellipse');
      body.setAttribute('cx', 13); body.setAttribute('cy', 15);
      body.setAttribute('rx', 11); body.setAttribute('ry', 13);
      body.setAttribute('fill', c); body.setAttribute('stroke', 'rgba(0,0,0,.16)'); body.setAttribute('stroke-width', '1');
      var shine = document.createElementNS(NS, 'ellipse');
      shine.setAttribute('cx', 9); shine.setAttribute('cy', 10);
      shine.setAttribute('rx', 3); shine.setAttribute('ry', 4.5);
      shine.setAttribute('fill', 'rgba(255,255,255,.6)');
      var knot = document.createElementNS(NS, 'path');
      knot.setAttribute('d', 'M13 28 L10 32 L16 32 Z');
      knot.setAttribute('fill', c);
      var str = document.createElementNS(NS, 'path');
      str.setAttribute('d', 'M13 32 Q18 36 13 42');
      str.setAttribute('fill', 'none');
      str.setAttribute('stroke', '#a08b62');
      str.setAttribute('stroke-width', '1.4');
      sv.appendChild(body); sv.appendChild(shine); sv.appendChild(knot); sv.appendChild(str);
      return sv;
    }

    /* --- mode quantités : une ligne par grandeur, l'enfant construit tout --- */
    if (groups) {
      st.g = Array.isArray(st.g) ? st.g : [];
      var rows = [], btns = [];
      groups.forEach(function (g, gi) {
        if (st.g[gi] == null) st.g[gi] = 0;
        var box = el('div');
        box.style.cssText = 'margin:6px 0;padding:6px 8px;border:2px solid var(--line);border-radius:14px';
        var head = el('div', 'row');
        head.style.cssText = 'align-items:center;gap:8px';
        var dot = el('span');
        dot.style.cssText = 'width:14px;height:14px;border-radius:50%;display:inline-block;background:' + g.c;
        var lab = el('span', null, g.label || '');
        lab.style.fontWeight = '800';
        lab.style.fontSize = '.9rem';
        var minus = el('button', 'chip', '−');
        minus.type = 'button';
        minus.setAttribute('data-g', gi);
        minus.setAttribute('data-k', 'minus');
        var plus = el('button', 'chip', '+');
        plus.type = 'button';
        plus.setAttribute('data-g', gi);
        plus.setAttribute('data-k', 'plus');
        var cnt = el('b');
        cnt.style.cssText = 'min-width:24px;text-align:center;font-size:1.15rem';
        head.appendChild(dot); head.appendChild(lab);
        head.appendChild(minus); head.appendChild(cnt); head.appendChild(plus);
        var p10 = null;
        if (tens) {
          p10 = el('button', 'chip', '+10');
          p10.type = 'button';
          p10.style.fontSize = '.8rem';
          p10.style.padding = '0 8px';
          p10.setAttribute('data-g', gi);
          p10.setAttribute('data-k', 'ten');
          head.appendChild(p10);
        }
        var draw = el('div', 'row');
        draw.style.cssText = 'flex-wrap:wrap;margin-top:4px;align-items:flex-end';
        box.appendChild(head);
        box.appendChild(draw);
        wrap.appendChild(box);
        function paint() {
          var n = st.g[gi];
          cnt.textContent = n;
          draw.innerHTML = '';
          if (tens) {
            for (var a = 0; a < Math.floor(n / 10); a++) draw.appendChild(rod(g.c));
            for (var u = 0; u < n % 10; u++) draw.appendChild(unit(g.c));
          } else {
            for (var k = 0; k < n; k++) draw.appendChild(isBalloon ? balloon(g.c) : unit(g.c));
          }
          onChange();
        }
        minus.onclick = function () { st.g[gi] = Math.max(0, st.g[gi] - 1); paint(); };
        plus.onclick = function () { st.g[gi] = Math.min(g.n + 5, st.g[gi] + 1); paint(); };
        if (p10) p10.onclick = function () { st.g[gi] = Math.min(g.n + 5, st.g[gi] + 10); paint(); };
        btns.push(minus, plus);
        if (p10) btns.push(p10);
        rows.push({ g: g, box: box, paint: paint });
        paint();
      });
      return {
        el: wrap,
        credit: function () {
          var ok = 0;
          groups.forEach(function (g, gi) { if (st.g[gi] === g.n) ok++; });
          return groups.length ? ok / groups.length : 0;
        },
        answered: function () {
          for (var i = 0; i < st.g.length; i++) if (st.g[i] > 0) return true;
          return false;
        },
        mark: function () {
          rows.forEach(function (r) {
            var i = groups.indexOf(r.g);
            r.box.style.borderColor = st.g[i] === r.g.n ? 'var(--ok)' : 'var(--no)';
            r.paint();
          });
          btns.forEach(function (x) { x.disabled = true; });
        },
        fix: function () {
          var bad = groups.filter(function (g, gi) { return st.g[gi] !== g.n; });
          if (!bad.length) return '';
          return 'المطلوب: ' + groups.map(function (g) { return (g.label ? g.label + ' ' : '') + g.n; }).join(' · ');
        }
      };
    }

    /* --- mode simple : un seul compteur --- */
    var given = Array.isArray(b.given) ? b.given : [];
    var givenCount = given.reduce(function (a, g) { return a + (g.n || 0); }, 0);
    var row = el('div', 'row');
    var minus = el('button', 'chip', '−');
    minus.type = 'button';
    var plus = el('button', 'chip', '+');
    plus.type = 'button';
    var val = el('div', 'center');
    val.style.fontWeight = '900';
    val.style.fontSize = '1.4rem';
    var givenRow = el('div', 'row');
    givenRow.style.flexWrap = 'wrap';
    var addRow = el('div', 'row');
    addRow.style.flexWrap = 'wrap';
    addRow.style.marginTop = '4px';
    var cap = el('div', 'muted center');
    cap.style.fontSize = '.8rem';
    function paint() {
      val.textContent = st.n;
      givenRow.innerHTML = '';
      addRow.innerHTML = '';
      given.forEach(function (g) {
        for (var i = 0; i < (g.n || 0); i++) givenRow.appendChild(isBalloon ? balloon(g.c || '#ffd43b') : unit());
      });
      for (var j = 0; j < st.n; j++) addRow.appendChild(isBalloon ? balloon(b.addColor || '#e8453c') : unit());
      cap.textContent = givenCount
        ? (isBalloon ? 'المعطى ' + givenCount + ' بالونة، وأضفت ' + st.n : 'المعطى ' + givenCount + ' مربعا، وأضفت ' + st.n)
        : '';
      onChange();
    }
    minus.onclick = function () { st.n = Math.max(0, st.n - 1); paint(); };
    plus.onclick = function () { st.n = Math.min(20, st.n + 1); paint(); };
    row.appendChild(minus);
    row.appendChild(val);
    row.appendChild(plus);
    wrap.appendChild(row);
    if (givenCount) wrap.appendChild(givenRow);
    wrap.appendChild(addRow);
    if (givenCount) wrap.appendChild(cap);
    paint();
    return {
      el: wrap,
      credit: function () { return st.n === b.answer ? 1 : 0; },
      answered: function () { return st.n > 0; },
      mark: function () { minus.disabled = true; plus.disabled = true; val.style.color = st.n === b.answer ? 'var(--ok)' : 'var(--no)'; },
      fix: function () {
        if (st.n === b.answer) return '';
        return isBalloon ? 'المطلوب إضافة ' + b.answer + ' بالونات حمراء' : 'المطلوب: ' + b.answer;
      }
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
    R.onResize(wrap, drawAll);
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
    rect: '<rect x="3" y="12" width="34" height="16" rx="3"/>',
    star: '<polygon points="20,3 24.9,14.6 37.5,15.6 27.9,24 30.9,36.2 20,29.6 9.1,36.2 12.1,24 2.5,15.6 15.1,14.6"/>',
    heart: '<path d="M20 35C10 27.5 3.5 21.6 3.5 14.6 3.5 8.9 8 4.6 13.2 4.6c3 0 5.6 1.4 6.8 3.6 1.2-2.2 3.8-3.6 6.8-3.6 5.2 0 9.7 4.3 9.7 10 0 7-6.5 12.9-16.5 20.4z"/>'
  };
  function shapeSvg(name, color, size, filled) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 40 40');
    svg.setAttribute('width', size || 34);
    svg.setAttribute('height', size || 34);
    svg.setAttribute('class', 'shp');
    var fill = filled === false ? 'none' : (color || '#0f2a5c');
    var stroke = filled === false ? (color || '#0f2a5c') : '#0f2a5c';
    svg.innerHTML = '<g fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6">' +
      (SHAPES[name] || SHAPES.square) + '</g>';
    return svg;
  }
  function keyOf(o) {
    return o.s + '|' + String(o.c).toLowerCase() + '|' + (o.z || 1) + '|' + (o.f === 0 ? 0 : 1);
  }
  var SHAPE_NAMES = {
    square: 'المربع', circle: 'الدائرة', triangle: 'المثلث', diamond: 'المعيّن',
    hexagon: 'السداسي', pentagon: 'الخماسي', rect: 'المستطيل', star: 'النجمة', heart: 'القلب'
  };
  var PIC_SHAPES = {
    '\u25CF': ['circle', 1], '\u25CB': ['circle', 0], '\u25EF': ['circle', 0],
    '\u25A0': ['square', 1], '\u25A1': ['square', 0], '\u25AD': ['rect', 1],
    '\u25B2': ['triangle', 1], '\u25B3': ['triangle', 0],
    '\u2605': ['star', 1], '\u2606': ['star', 0], '\u2665': ['heart', 1]
  };
  var SHAPE_COLORS = {
    circle: '#2f8f4e', square: '#2f6fb5', triangle: '#e08a2e',
    rect: '#7b5ea7', star: '#d4a017', heart: '#d1495b'
  };
  /* une forme dessinee a partir de son caractere, pour les enonces qui la tapaient en texte */
  R.shapeFor = function (ch) {
    var m = PIC_SHAPES[String(ch || '').trim()];
    if (!m) return null;
    return { s: m[0], c: SHAPE_COLORS[m[0]], f: m[1] };
  };
  R.shapeSVG = shapeSvg;
  window.RAIDA_SHAPE_PATH = SHAPES;

  R.shapeseq = function (b, st, onChange) {
    var wrap = el('div', 'shq');
    var seq = b.seq || [];
    var row = el('div', 'shq-row shq-fit');
    seq.forEach(function (o) {
      var cell = el('div', 'shq-cell');
      cell.appendChild(shapeSvg(o.s, o.c, 30 * (o.z || 1), o.f !== 0));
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
      btn.appendChild(shapeSvg(o.s, o.c, 42 * (o.z || 1), o.f !== 0));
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
      fix: function () {
        var a = b.answer || {};
        var nm = SHAPE_NAMES[a.s] || '';
        var sz = (a.z && a.z < 1) ? ' \u0627\u0644\u0635\u063a\u064a\u0631' : '';
        return '\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0647\u0648 ' + nm + sz + '.';
      }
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
    /* l'operation vient du bloc : jamais de « + » impose */
    return R.vop({ id: b.id, a: b.a, b: b.b, op: b.op || '+', answer: b.answer,
      prompt: b.prompt, points: b.points, carry: b.carry }, st, onChange);
  };

  /* ============ comparer : deux nombres, une case au milieu, 3 symboles === */
  R.cmpmiddle = function (b, st, onChange) {
    var wrap = el('div', 'cmp');
    var row = el('div', 'cmp-row');
    row.appendChild(el('span', 'cmp-num', String(b.left)));
    var box = el('button', 'cmp-box' + (st.value ? ' filled' : ''), st.value || '؟');
    box.type = 'button'; box.dir = 'ltr';
    box.setAttribute('aria-label', 'خانة المقارنة — حدّدها ثم اضغط العلامة في الأعلى');
    row.appendChild(box);
    row.appendChild(el('span', 'cmp-num', String(b.right)));
    wrap.appendChild(row);
    var answer = b.left < b.right ? '<' : b.left > b.right ? '>' : '=';
    /* علامات = < > مرة واحدة في شريط التمرين، لا في كل سؤال */
    var slot = {
      box: box,
      value: function () { return st.value; },
      locked: function () { return !!st.locked; },
      set: function (sym) {
        if (st.locked) return;
        st.value = sym;
        box.textContent = sym;
        box.classList.add('filled');
        onChange();
      }
    };
    box.onclick = function () { if (!st.locked && R.cmpActivate) R.cmpActivate(slot); };
    if (R.cmpRegister) R.cmpRegister(slot);
    return {
      el: wrap,
      credit: function () { return st.value === answer ? 1 : 0; },
      answered: function () { return st.value != null; },
      mark: function () {
        st.locked = true;
        box.disabled = true;
        box.textContent = answer;
        box.classList.remove('active');
        box.classList.add('filled', answer === st.value ? 'ok' : 'no');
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
