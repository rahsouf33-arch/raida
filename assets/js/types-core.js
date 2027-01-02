/* رائدة — Raida · question renderers (one engine for every subject)
   Every renderer returns { el, credit, fix, answered }:
     credit()  -> 0..1 fraction of the question's points earned
     fix()     -> text shown after correction, '' when nothing to show
     answered()-> true when the child has given an answer                    */
(function () {
  'use strict';
  var R = (window.RAIDA_TYPES = {});
  /* la matiere francaise parle francais : meme rendu, textes francais */
  function FR() { return window.RAIDA_LANG === 'fr'; }
  var LTR_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح'];

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[\u0610-\u061A\u064B-\u0652\u0640]/g, '') // tashkeel + tatweel
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[’`]/g, "'").replace(/[.,!?;:،؛]/g, '')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function normLatin(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[’`]/g, "'").replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  R.norm = norm;
  R.normLatin = normLatin;


  /* ---------- melange stable, derive de l'identifiant de la question ------
     Le meme exercice garde le meme ordre pendant toute la session, mais
     l'ordre n'est jamais celui de la reponse.                              */
  function hash32(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seededShuffle(arr, seed) {
    var r = arr.slice(), h = hash32(String(seed || 'raida'));
    function rnd() { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1)), t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }
  function shuffledNotSorted(n, seed) {
    var idx = [];
    for (var i = 0; i < n; i++) idx.push(i);
    var out = seededShuffle(idx, seed);
    var same = out.every(function (v, k) { return v === k; });
    if (same && n > 1) out = out.slice(1).concat(out.slice(0, 1));
    return out;
  }
  R.seededShuffle = seededShuffle;
  R.shuffledNotSorted = shuffledNotSorted;

  function shuffle(a) {
    var r = a.slice(), i, j, t;
    for (i = r.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  R.shuffle = shuffle;

  var SHAPE_CH = '\u25B2\u25BC\u25A0\u25A1\u25CF\u25CB\u25C6\u25C7\u2605\u2606\u25B3\u25BD\u25C1\u25B7\u25B6\u25C0\u25AA\u25AB\u25FC\u25FB';
  var SHAPE_RUN = new RegExp('^(.*?)((?:[\\s]*[' + SHAPE_CH + '?\u061F]){3,}\\s*)$');
  /* une suite de figures en fin d'enonce passe sur sa propre ligne, jamais coupee */
  function splitShapes(line) {
    var m = String(line).match(SHAPE_RUN);
    if (!m) return null;
    var head = m[1].replace(/[:\u060C,\s]+$/, '');
    if (!head) return null;
    return { head: head, shapes: m[2].trim() };
  }
  R.splitShapes = splitShapes;

  function promptEl(b, dir) {
    var p = el('div', 'q-prompt');
    p.dir = dir || 'rtl';
    if (b.prompt_note) {
      var n = el('div', 'muted');
      n.style.fontSize = '.88rem';
      n.style.fontWeight = '600';
      n.textContent = b.prompt_note;
      p.appendChild(n);
    }
    var body = el('div');
    var _lines = String(b.prompt || '').split('\n');
    var _ops = _lines.length >= 4 && _lines.every(function (l) { return /^[\d\s+\-×x*÷/=.,]+(?:_{2,}|\{\d*\})\s*$/.test(l.trim()); });
    if (_ops) body.classList.add('ops-grid');
    _lines.forEach(function (line) {
      /* la virgule colle au nombre qui la precede */
      line = String(line).replace(/\s+([,\u060C])\s*/g, '$1 ');
      var sp = splitShapes(line);
      if (sp) {
        var t = el('div', null, sp.head);
        t.dir = /[\u0600-\u06FF]/.test(sp.head) ? (b.dir || 'rtl') : (b.dir || 'ltr');
        body.appendChild(t);
        var sl = el('div', 'shp-line', sp.shapes);
        sl.dir = 'ltr';
        body.appendChild(sl);
        return;
      }
      var ln = el('div', null, line);
      var arabic = /[\u0600-\u06FF]/.test(line);
      ln.dir = arabic ? (b.dir || 'rtl') : (b.dir || 'ltr');
      body.appendChild(ln);
    });
    p.appendChild(body);
    return p;
  }
  R.promptEl = promptEl;

  /* ---------------- choice (one answer) ---------------- */
  R.choice = function (b, st, onChange) {
    var wrap = el('div'), opts = el('div', 'opts' + (b.row ? ' one-row' : '') + ((b.options||[]).length<=4 && (b.options||[]).every(function(o){return String(o).length<=22;}) ? ' opts-short' : ''));
    var dir = b.dir || (FR() ? 'ltr' : 'rtl');
    var list = b.fixed ? (b.options || []).slice() : shuffle(b.options);
    list.forEach(function (o, i) {
      var btn = el('button', 'opt');
      btn.type = 'button';
      btn.dir = dir;
      var k = el('span', 'key', ((dir === 'ltr' || FR()) ? String.fromCharCode(65 + i) : (LTR_LETTERS[i] || String(i + 1))));
      btn.appendChild(k);
      var _osp = el('span', /[\u0600-\u06FF]/.test(String(o)) ? null : 'ltr-opt', o);
      if (_osp.className) _osp.dir = 'ltr';
      btn.appendChild(_osp);
      btn.onclick = function () {
        if (st.locked) return;
        st.value = o;
        Array.prototype.forEach.call(opts.children, function (c) { c.classList.toggle('sel', c === btn); });
        onChange();
      };
      btn.dataset.value = o;
      opts.appendChild(btn);
    });
    if (b.pic) wrap.appendChild(picNode(b.pic, 'choice-pic'));
    wrap.appendChild(opts);
    return {
      el: wrap,
      credit: function () { return st.value != null && st.value === b.answer ? 1 : 0; },
      answered: function () { return st.value != null; },
      mark: function (good) {
        Array.prototype.forEach.call(opts.children, function (c) {
          c.disabled = true;
          if (c.dataset.value === b.answer) c.classList.add('ok');
          else if (c.dataset.value === st.value) c.classList.add('no');
          c.classList.remove('sel');
        });
      },
      fix: function () { return st.value === b.answer ? '' : (FR() ? 'La bonne réponse : ' : 'الجواب الصحيح: ') + b.answer; }
    };
  };

  /* ---------------- multi (several answers, good-bad) ---------------- */
  R.multi = function (b, st, onChange) {
    var wrap = el('div'), opts = el('div', 'opts' + ((b.options||[]).length<=4 && (b.options||[]).every(function(o){return String(o).length<=22;}) ? ' opts-short' : ''));
    var dir = b.dir || 'rtl';
    st.pick = st.pick || [];
    shuffle(b.options).forEach(function (o, i) {
      var btn = el('button', 'opt');
      btn.type = 'button';
      btn.dir = dir;
      btn.dataset.value = o;
      btn.appendChild(el('span', 'key', FR() ? String.fromCharCode(65 + i) : (LTR_LETTERS[i] || String(i + 1))));
      btn.appendChild(el('span', null, o));
      if (st.pick.indexOf(o) >= 0) btn.classList.add('sel');
      btn.onclick = function () {
        if (st.locked) return;
        var k = st.pick.indexOf(o);
        if (k >= 0) st.pick.splice(k, 1); else st.pick.push(o);
        btn.classList.toggle('sel');
        onChange();
      };
      opts.appendChild(btn);
    });
    wrap.appendChild(opts);
    var note = el('div', 'multi-note', FR() ? 'Tu peux choisir plusieurs réponses.' : 'يمكن اختيار أكثر من جواب.');
    wrap.appendChild(note);
    var total = b.answers.length;
    return {
      el: wrap,
      credit: function () {
        var good = 0, bad = 0;
        st.pick.forEach(function (v) { if (b.answers.indexOf(v) >= 0) good++; else bad++; });
        return Math.max(0, good - bad) / total;
      },
      answered: function () { return st.pick.length > 0; },
      mark: function () {
        Array.prototype.forEach.call(opts.children, function (c) {
          c.disabled = true;
          var v = c.dataset.value, isY = b.answers.indexOf(v) >= 0, picked = st.pick.indexOf(v) >= 0;
          c.classList.remove('sel');
          if (isY) c.classList.add('ok');
          else if (picked) c.classList.add('no');
        });
      },
      fix: function () {
        var missing = b.answers.filter(function (v) { return st.pick.indexOf(v) < 0; });
        var extra = st.pick.filter(function (v) { return b.answers.indexOf(v) < 0; });
        if (!missing.length && !extra.length) return '';
        return (FR() ? 'La bonne réponse : ' : 'الجواب الصحيح: ') + b.answers.join(' · ');
      }
    };
  };

  /* ---------------- fill (inline blanks; numeric or text) ---------------- */
  /* b.prompt uses {} or {0},{1}... ; b.answers is a list of strings */
  R.fill = function (b, st, onChange) {
    var wrap = el('div');
    var _fl = String(b.prompt || '').split('\n');
    var _isOps = _fl.length >= 4 && _fl.every(function (l) { return /^[\d\s+\-\u00D7x*\u00F7/=.,]+(?:_{2,}|\{\d*\})\s*$/.test(l.trim()); });
    if (_isOps) wrap.classList.add('ops-grid');
    /* نصف/ضعف العدد هو ___ : خانات الأجوبة مصطفة خانة تحت خانة أيضًا */
    var _isMentalTxt = !_isOps && _fl.length >= 1 && _fl.length <= 3 && _fl.every(function (l) {
      return /^(?:ضِعْفُ|ضعف|نِصْفُ|نصف)\s+العدد\s+\d+\s+هو\s*(?:_{2,}|\{\d*\})\s*$/.test(l.trim());
    });
    if (_isMentalTxt) wrap.classList.add('mental-lines');
    st.vals = st.vals || [];
    var inputs = [];
    var idx = 0;
    function makeInput() {
      var k = idx++;
      var inp = el('input', 'blank-in ltr');
      inp.type = 'text';
      inp.inputMode = b.numeric === false ? 'text' : 'numeric';
      inp.autocomplete = 'off';
      inp.setAttribute('aria-label', (FR() ? 'Champ ' : 'الفراغ ') + (k + 1));
      inp.dataset.k = k;
      inp.value = st.vals[k] == null ? '' : st.vals[k];
      inp.oninput = (function (kk, node) {
        return function () { st.vals[kk] = node.value; onChange(); };
      })(k, inp);
      inputs.push(inp);
      return inp;
    }
    var _barLines = _fl.map(function (l) { return l.split(/\{\d*\}|_{2,}/); });
    if (_fl.length === 3 && _barLines.every(function (x) { return x.length === 2; }) &&
        /الكل/.test(_barLines[0][0]) && /الجزء/.test(_barLines[1][0]) && /الجزء/.test(_barLines[2][0])) {
      var bm0 = el('div', 'bar-model');
      bm0.dir = 'rtl';
      _barLines.forEach(function (x, i) {
        var cell = el('div', 'bar-cell' + (i === 0 ? ' bar-whole' : ''));
        cell.appendChild(el('span', 'bar-lab', x[0].trim()));
        cell.appendChild(makeInput());
        bm0.appendChild(cell);
      });
      wrap.appendChild(bm0);
    } else String(b.prompt || '').split('\n').forEach(function (line) {
      line = String(line).replace(/\s+([,\u060C])\s*/g, '$1 ');
      var parts = line.split(/\{\d*\}|_{2,}/);
      /* مخطط الكل/الجزء: الكل شريط كامل العرض والجزآن تحته، يملأ البطاقة
         بدل خانات مكدسة في طرف وفراغ ضخم مقابله */
      if (parts.length === 4 && /الكل/.test(parts[0]) && /الجزء/.test(parts[1]) && /الجزء/.test(parts[2])) {
        var bm = el('div', 'bar-model');
        bm.dir = 'rtl';
        for (var bi2 = 0; bi2 < 3; bi2++) {
          var cell = el('div', 'bar-cell' + (bi2 === 0 ? ' bar-whole' : ''));
          cell.appendChild(el('span', 'bar-lab', parts[bi2].trim()));
          cell.appendChild(makeInput());
          bm.appendChild(cell);
        }
        wrap.appendChild(bm);
        return;
      }
      var row = el('div', 'eq-row');
      var arabic = /[\u0600-\u06FF]/.test(line);
      /* تحويل/قياس بلا حروف عربية يُقرأ LTR: 28 m = [خانة] cm،
         الخانة قبل الوحدة و= ملتصقة، لا تنعكس بـ dir rtl في البيانات */
      row.dir = (_isOps || !arabic) ? 'ltr' : (b.dir || 'rtl');
      if (/بالحروف/.test(line)) row.classList.add('letters-row');
      /* الكتابة العشرية: العملية و= والخانة في سطر واحد مرتب */
      if (/بالكتابة العشرية/.test(line)) row.classList.add('decimal-row');
      if (/الجزء الصحيح|الجزء العشري|قيمة الرقم|أقرّب|أُقَرِّبُ|في العدد/.test(line)) row.classList.add('big-num-row');
      if (/(?:_{2,}|\{\d*\})\s*(?:cm²|m²|cm|mm|km|kg|m|g)\b/.test(line)) row.classList.add('unit-row');
      if (!parts.some(function (x) { return String(x).trim(); })) row.classList.add('solo-blank');
      var rowTxt = parts.join('').trim();
      if (/[0-9\u0660-\u0669]/.test(rowTxt) && rowTxt.length <= 30) row.classList.add('oneline');
      if (FR() && rowTxt.length <= 34) row.classList.add('oneline');
      if (parts.length > 2) row.classList.add('multi');
      if (_isOps && parts.length === 2) row.classList.add('op-line');
      if (_isMentalTxt && parts.length === 2) row.classList.add('mental-line');
      parts.forEach(function (part, i) {
        if (part && _isOps && i === 0) {
          /* العملية وعلامة = في عمودين ثابتين: = وحدة تحت وحدة */
          var _eqm = /^(.*?)\s*(=)\s*$/.exec(part);
          if (_eqm) {
            row.appendChild(el('span', 'op-expr', _eqm[1].trim()));
            row.appendChild(el('span', 'op-eq', '='));
          } else row.appendChild(el('span', 'op-expr', part.trim()));
        } else if (part && _isMentalTxt && i === 0) {
          row.appendChild(el('span', 'mental-txt', part.trim()));
        } else if (part) row.appendChild(el('span', /^[,\u060C;\u061B]/.test(part) ? 'punct' : null, part));
        if (i < parts.length - 1) {
          var k = idx++;
          var inp = el('input', 'blank-in ltr');
          inp.type = 'text';
          inp.inputMode = b.numeric === false ? 'text' : 'numeric';
          inp.autocomplete = 'off';
          inp.setAttribute('aria-label', (FR() ? 'Champ ' : 'الفراغ ') + (k + 1));
          inp.dataset.k = k;
          inp.value = st.vals[k] == null ? '' : st.vals[k];
          if (FR()) {
            /* meme largeur que la reponse attendue : une case, pas un champ */
            var _a = String((b.answers || [])[k] == null ? '' : (b.answers || [])[k]);
            var _w = Math.max(2.4, Math.min(7.5, 0.62 * _a.length + 1.3));
            inp.style.width = _w + 'em';
            inp.style.minWidth = _w + 'em';
            inp.style.maxWidth = _w + 'em';
            inp.style.height = '1.9em';
            inp.style.minHeight = '1.9em';
            inp.style.padding = '0 4px';
            inp.style.borderRadius = '8px';
            inp.style.verticalAlign = 'middle';
          }
          inp.oninput = (function (kk, node) {
            return function () { st.vals[kk] = node.value; onChange(); };
          })(k, inp);
          inputs.push(inp);
          row.appendChild(inp);
        }
      });
      wrap.appendChild(row);
    });
    if (b.bank && b.bank.length) {
      var bankEl = el('div', 'bank');
      var chips = [];
      inputs.forEach(function (i) {
        i.readOnly = true;
        i.classList.add('tap-slot', 'no-pad');
        if (!i.value) i.placeholder = FR() ? '' : '؟';
      });
      function syncChips() {
        chips.forEach(function (c) {
          var hit = inputs.some(function (i) { return i.value && i.value === c.textContent; });
          c.classList.toggle('on', hit);
          c.setAttribute('aria-pressed', hit ? 'true' : 'false');
        });
      }
      shuffle(b.bank).forEach(function (w) {
        var c = el('button', 'chip', w);
        c.type = 'button';
        c.onclick = function () {
          if (st.locked) return;
          var t = null;
          for (var i = 0; i < inputs.length; i++) { if (!inputs[i].value) { t = inputs[i]; break; } }
          if (!t) t = inputs[0];
          t.value = w;
          st.vals[+t.dataset.k] = w;
          syncChips();
          onChange();
        };
        chips.push(c);
        bankEl.appendChild(c);
      });
      wrap.insertBefore(bankEl, wrap.firstChild);
      inputs.forEach(function (i) {
        i.onclick = function () {
          if (st.locked) return;
          i.value = '';
          st.vals[+i.dataset.k] = '';
          syncChips();
          onChange();
        };
      });
      syncChips();
    }
    if (b.unit) wrap.appendChild(el('div', 'muted', b.unit));
    function ok1(v, a) {
      if (v == null || String(v).trim() === '') return false;
      if (String(a).includes('|')) return String(a).split('|').some(function (x) { return ok1(v, x.trim()); });
      if (String(a).includes('|')) return String(a).split('|').some(function (x) { return ok1(v, x.trim()); });
      if (String(a).includes('|')) return String(a).split('|').some(function (x) { return ok1(v, x.trim()); });
      if (b.numeric === false) return norm(v) === norm(a) || normLatin(v) === normLatin(a);
      return String(v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\s/g, '') === String(a);
    }
    var inst = {
      el: wrap,
      credit: function () {
        if (inputs.length === 1 && b.answers.length > 1)
          return b.answers.some(function (a) { return ok1(st.vals[0], a); }) ? 1 : 0;
        if (inputs.length === 1 && b.answers.length > 1)
          return b.answers.some(function (a) { return ok1(st.vals[0], a); }) ? 1 : 0;
        if (inputs.length === 1 && b.answers.length > 1)
          return b.answers.some(function (a) { return ok1(st.vals[0], a); }) ? 1 : 0;
        var ws = b.weights || b.answers.map(function () { return 1; });
        var tot = 0, got = 0;
        b.answers.forEach(function (a, i) {
          var w = ws[i] == null ? 1 : ws[i];
          tot += w;
          if (ok1(st.vals[i], a)) got += w;
        });
        return tot ? got / tot : 0;
      },
      answered: function () { return st.vals.some(function (v) { return v != null && String(v).trim() !== ''; }); },
      mark: function () {
        inputs.forEach(function (inp, i) {
          inp.disabled = true;
          var good = (inputs.length === 1 && b.answers.length > 1)
            ? b.answers.some(function (a) { return ok1(st.vals[0], a); }) : ok1(st.vals[i], b.answers[i]);
          inp.classList.add(good ? 'ok' : 'no');
        });
      },
      fix: function () { return (FR() ? 'Réponse : ' : 'الجواب: ') +
        ((inputs.length === 1 && b.answers.length > 1) ? b.answers[0] : b.answers.map(function (a) { return String(a).split('|')[0]; }).join(' · ')); }
    };
    var numericFill = inputs.length && !(b.bank && b.bank.length) &&
      b.answers.every(function (a) { return String(a).split('|').every(function (x) { return /^[\d.,\u0660-\u0669]+$/.test(x.trim()); }); });
    if (numericFill) {
      var groups = b.answers.map(function (a, i) {
        return { inputs: inputs[i] ? [inputs[i]] : [], answer: String(a) };
      }).filter(function (g) { return g.inputs.length; });
      /* les maths se tapent a la tablette ; les autres matieres choisissent */
      var isMath = /^math/.test(String(b.id || ''));
      return R.numUI(inst, groups, st, onChange, !isMath);
    }
    return inst;
  };

  /* ---------------- select (one row, tap the right word) ---------------- */

  /* ---- مقارنة الأعداد: شريط علامات واحد مشترك للتمرين كله ----
     التلميذ يحدد خانة المقارنة ثم يضغط = أو < أو > فتوضع فيها،
     ثم تنتقل الخانة المحددة تلقائيًا إلى الخانة الفارغة التالية. */
  var cmpSlots = [], cmpActive = null;
  function cmpPaintActive() {
    cmpSlots.forEach(function (s) {
      if (s.box) s.box.classList.toggle('active', s === cmpActive);
    });
  }
  R.isCompareSelect = function (b) {
    if (!b || b.t !== 'select') return false;
    var opts = (b.options || []).map(String);
    return opts.length === 3 && ['<', '=', '>'].every(function (x) { return opts.indexOf(x) >= 0; }) &&
      /^\s*[\d\s.,]+_{2,}[\d\s.,]+\s*$/.test(String(b.prompt || ''));
  };
  R.cmpRegister = function (slot) {
    cmpSlots.push(slot);
    if (!cmpActive) cmpActive = slot;
    cmpPaintActive();
  };
  R.cmpActivate = function (slot) { cmpActive = slot; cmpPaintActive(); };
  R.cmpPlace = function (sym) {
    var slot = cmpActive;
    if (!slot || slot.locked()) slot = cmpSlots.filter(function (s) { return !s.locked() && !s.value(); })[0];
    if (!slot) return;
    slot.set(sym);
    var next = cmpSlots.filter(function (s) { return !s.locked() && !s.value(); })[0];
    cmpActive = next || slot;
    cmpPaintActive();
  };
  R.cmpRail = function () {
    cmpSlots = []; cmpActive = null;
    var rail = el('div', 'cmp-rail');
    rail.setAttribute('aria-label', 'علامات المقارنة');
    rail.appendChild(el('span', 'cmp-rail-lab', 'حدّد الخانة ثم اضغط العلامة:'));
    ['=', '<', '>'].forEach(function (sym) {
      var btn = el('button', 'cmp-sym cmp-rail-btn', sym);
      btn.type = 'button'; btn.dir = 'ltr';
      btn.setAttribute('aria-label', 'علامة ' + sym);
      btn.onclick = function () { R.cmpPlace(sym); };
      rail.appendChild(btn);
    });
    return rail;
  };
  R.select = function (b, st, onChange) {
    if (R.isCompareSelect(b)) {
      var cwrap = el('div', 'cmp');
      var crow = el('div', 'cmp-row');
      var cparts = String(b.prompt).split(/_{2,}/);
      crow.appendChild(el('span', 'cmp-num', (cparts[0] || '').trim()));
      var cbox = el('button', 'cmp-box' + (st.value ? ' filled' : ''), st.value || '؟');
      cbox.type = 'button'; cbox.dir = 'ltr';
      cbox.setAttribute('aria-label', 'خانة المقارنة — حدّدها ثم اضغط العلامة في الأعلى');
      var cslot = {
        box: cbox,
        value: function () { return st.value; },
        locked: function () { return !!st.locked; },
        set: function (sym) {
          if (st.locked) return;
          st.value = sym;
          cbox.textContent = sym;
          cbox.classList.add('filled');
          onChange();
        }
      };
      cbox.onclick = function () { if (!st.locked) R.cmpActivate(cslot); };
      R.cmpRegister(cslot);
      crow.appendChild(cbox);
      crow.appendChild(el('span', 'cmp-num', (cparts[1] || '').trim()));
      cwrap.appendChild(crow);
      return {
        el: cwrap,
        credit: function () { return st.value === b.answer ? 1 : 0; },
        answered: function () { return !!st.value; },
        mark: function () {
          st.locked = true;
          cbox.disabled = true;
          cbox.textContent = b.answer;
          cbox.classList.remove('active');
          cbox.classList.add('filled', st.value === b.answer ? 'ok' : 'no');
        },
        fix: function () { return st.value === b.answer ? '' : (FR() ? 'Réponse : ' : 'الجواب: ') + b.answer; }
      };
    }
    var wrap = el('div');
    var lbl = el('div', 'lbl cmp-lbl');
    /* بلا فراغ في النص: العنوان في رأس البطاقة يكفي، لا تكرار داخل الجسم */
    if (!/_{2,}|\{\d*\}/.test(b.prompt || '')) lbl.style.display = 'none';
    lbl.innerHTML = esc(b.prompt || '').replace(/_{2,}/g, '<span class="cmp-blank">؟</span>');
    lbl.dir = b.dir || 'rtl';
    var row = el('div', 'opt-chips');
    var btns = [];
    shuffle(b.options).forEach(function (o) {
      var c = el('button', 'opt-chip', o);
      c.type = 'button';
      c.dataset.value = o;
      if (st.value === o) c.classList.add('sel');
      c.onclick = function () {
        if (st.locked) return;
        st.value = (st.value === o) ? null : o;
        btns.forEach(function (x) { x.classList.toggle('sel', st.value != null && x.dataset.value === st.value); });
        onChange();
      };
      btns.push(c);
      row.appendChild(c);
    });
    wrap.appendChild(lbl);
    wrap.appendChild(row);
    return {
      el: wrap,
      credit: function () { return st.value === b.answer ? 1 : 0; },
      answered: function () { return !!st.value; },
      mark: function () {
        btns.forEach(function (c) {
          c.disabled = true;
          if (c.dataset.value === b.answer) c.classList.add('ok');
          else if (c.dataset.value === st.value) c.classList.add('no');
        });
      },
      fix: function () { return st.value === b.answer ? '' : (FR() ? 'Réponse : ' : 'الجواب: ') + b.answer; }
    };
  };

  /* ---------------- match (rows of dropdowns or word-bank slots) ---------------- */
  R.match = function (b, st, onChange) {
    var wrap = el('div');
    st.vals = st.vals || [];
    var pairs = b.pairs || [];
    var opts = (b.options && b.options.length)
      ? b.options
      : uniq(pairs.map(function (p) { return p[1]; }).concat(b.extra || []));
    function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
    var rows = [], selects = [];
    if (b.mode === 'slot') {
      var bank = el('div', 'bank');
      var used = function (v) { return st.vals.indexOf(v) >= 0; };
      R.shuffledNotSorted(opts.length, (b.id || 'match') + ':bank').map(function (k) { return opts[k]; }).forEach(function (o) {
        var c = el('button', 'chip', o);
        c.type = 'button';
        c.dataset.value = o;
        c.onclick = function () {
          if (st.locked) return;
          st.pickWord = o;
          Array.prototype.forEach.call(bank.children, function (x) { x.classList.toggle('sel', x === c); });
        };
        bank.appendChild(c);
      });
      wrap.appendChild(bank);
      var slotBox = el('div', 'slot-rows');
      wrap.appendChild(slotBox);
      function paintSlots() {
        slotBox.innerHTML = '';
        pairs.forEach(function (p, i) {
          var row = el('div', 'sel-row');
          row.dir = b.dir || 'rtl';
          var lbl = el('span', 'lbl');
          if (b.pairImg && b.pairImg[i] && b.pairImg[i][0]) {
            var pim = el('img', 'pair-thumb');
            pim.src = b.pairImg[i][0];
            pim.alt = p[0] || '';
            lbl.appendChild(pim);
            if (p[0]) lbl.appendChild(el('span', null, p[0]));
          } else {
            lbl.textContent = p[0];
          }
          row.appendChild(lbl);
          var slot = el('button', 'slot' + (st.vals[i] ? ' f' : ''), st.vals[i] || '…');
          slot.type = 'button';
          slot.onclick = function () {
            if (st.locked) return;
            if (st.pickWord) { st.vals[i] = st.pickWord; st.pickWord = null; }
            else st.vals[i] = '';
            paintSlots();
            onChange();
          };
          row.appendChild(slot);
          slotBox.appendChild(row);
        });
      }
      paintSlots();
      return {
        el: wrap,
        credit: function () {
          var good = 0;
          pairs.forEach(function (p, i) { if (st.vals[i] === p[1]) good++; });
          return good / pairs.length;
        },
        answered: function () { return st.vals.filter(Boolean).length > 0; },
        mark: function () {
          Array.prototype.forEach.call(wrap.querySelectorAll('.slot'), function (s, i) {
            s.classList.add(st.vals[i] === pairs[i][1] ? 'ok' : 'no');
          });
        },
        fix: function () { return (FR() ? 'Réponses : ' : 'الأجوبة: ') + pairs.map(function (p) { return p[0] + ' ← ' + p[1]; }).join(' · '); }
      };
    }
    var optOrder = R.shuffledNotSorted(opts.length, (b.id || 'match') + ':rows');
    var optShown = optOrder.map(function (k) { return opts[k]; });
    pairs.forEach(function (p, i) {
      var row = el('div', 'sel-row');
      row.dir = b.dir || 'rtl';
      var lbl = el('span', 'lbl');
      if (b.pairImg && b.pairImg[i] && b.pairImg[i][0]) {
        var pim = el('img');
        pim.src = b.pairImg[i][0];
        pim.alt = p[0] || '';
        pim.style.maxHeight = '58px';
        pim.style.borderRadius = '10px';
        pim.style.verticalAlign = 'middle';
        lbl.appendChild(pim);
      } else {
        lbl.textContent = p[0];
      }
      row.appendChild(lbl);
      var sel = el('select');
      sel.dir = b.dir || 'rtl';
      var f = el('option', null, '…'); f.value = ''; sel.appendChild(f);
      optShown.forEach(function (o) { var op = el('option', null, o); op.value = o; sel.appendChild(op); });
      if (st.vals[i] != null) sel.value = st.vals[i];
      sel.onchange = function () { st.vals[i] = sel.value; onChange(); };
      row.appendChild(sel);
      selects.push(sel);
      rows.push(row);
      wrap.appendChild(row);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        pairs.forEach(function (p, i) { if (st.vals[i] === p[1]) good++; });
        return good / pairs.length;
      },
      answered: function () { return st.vals.filter(Boolean).length > 0; },
      mark: function () {
        selects.forEach(function (s, i) {
          s.disabled = true;
          var ok = st.vals[i] === pairs[i][1];
          s.classList.add(ok ? 'ok' : 'no');
          if (!ok) s.value = pairs[i][1];
        });
      },
      fix: function () { return (FR() ? 'Réponses : ' : 'الأجوبة: ') + pairs.map(function (p) { return p[0] + ' ← ' + p[1]; }).join(' · '); }
    };
  };

  /* redessins au redimensionnement : une seule ecoute, les cartes parties sont oubliees */
  var RESIZERS = [];
  R.onResize = function (node, fn) {
    if (!node || typeof fn !== 'function') return;
    RESIZERS.push({ node: node, fn: fn });
  };
  window.addEventListener('resize', function () {
    for (var i = RESIZERS.length - 1; i >= 0; i--) {
      var r = RESIZERS[i];
      if (!r.node || !document.documentElement.contains(r.node)) { RESIZERS.splice(i, 1); continue; }
      try { r.fn(); } catch (e) { }
    }
  });

  /* ---------------- link (tap a left item, then a right item) ----------------
     Les deux colonnes sont reliées par une vraie flèche dessinée en SVG,
     recalculée au redimensionnement. */
  R.link = function (b, st, onChange) {
    var NS = 'http://www.w3.org/2000/svg';
    var wrap = el('div', 'link-wrap');
    var grid = el('div', 'link-grid');
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'link-svg');
    svg.setAttribute('aria-hidden', 'true');
    var leftCol = el('div', 'link-col'), rightCol = el('div', 'link-col');
    st.map = st.map || {};
    var lefts = [], rights = [];

    function fill(btn, text, img) {
      if (img) {
        var im = el('img', 'link-img');
        im.src = img;
        im.alt = text || '';
        btn.appendChild(im);
        if (text) btn.appendChild(el('span', 'link-txt', text));
      } else {
        btn.textContent = text;
      }
    }

    if (b.scene) {
      /* une seule image d'objets numerotes : le numero se touche, puis le mot */
      var sc = el('div', 'link-scene' + (b.pins ? ' has-pins' : ''));
      if (b.pins) grid.classList.add('has-pins');
      var sw = el('div', 'link-scene-wrap');
      var sim = el('img', 'link-scene-img');
      sim.src = b.scene; sim.alt = '';
      sw.appendChild(sim);
      sc.appendChild(sw);
      (b.left || []).forEach(function (t, i) {
        var btn = el('button', 'lnum' + (b.pins && b.pins[i] ? ' pin' : ''), String(t));
        btn.type = 'button';
        if (b.pins && b.pins[i]) {
          /* العلامة المرقمة فوق العضو نفسه في الصورة */
          btn.style.left = b.pins[i].x + '%';
          btn.style.top = b.pins[i].y + '%';
        } else btn.style.left = (12.5 + i * 25) + '%';
        btn.onclick = function () {
          if (st.locked) return;
          st.sel = st.sel === i ? null : i;
          paint();
        };
        btn.dataset.orig = String(i);
        lefts.push(btn);
        sw.appendChild(btn);
      });
      leftCol.appendChild(sc);
    } else (b.left || []).forEach(function (t, i) {
      var btn = el('button', 'link-btn');
      btn.type = 'button';
      fill(btn, t, b.leftImg && b.leftImg[i]);
      btn.onclick = function () {
        if (st.locked) return;
        st.sel = st.sel === i ? null : i;
        paint();
      };
      btn.dataset.orig = String(i);
      lefts.push(btn);
      leftCol.appendChild(btn);
    });
    var rightOrder = R.shuffledNotSorted((b.right || []).length, b.id || 'link');
    var shownToOrig = rightOrder;            /* position affichee -> index d'origine */
    var origToShown = {};
    rightOrder.forEach(function (orig, pos) { origToShown[orig] = pos; });
    rightOrder.forEach(function (j) {
      var t = (b.right || [])[j];
      var btn = el('button', 'link-btn');
      btn.type = 'button';
      fill(btn, t, b.rightImg && b.rightImg[j]);
      btn.dataset.orig = String(j);
      btn.onclick = function () {
        if (st.locked || st.sel == null) return;
        /* comme la page d'origine : deux éléments peuvent viser la même case
           (les exercices du labo ont parfois deux réponses identiques) */
        /* le meme mot touche deux fois efface la fleche : on peut se tromper */
        if (st.map[st.sel] === j) delete st.map[st.sel];
        else st.map[st.sel] = j;
        st.sel = null;
        paint();
        onChange();
      };
      rights[j] = btn;
      rightCol.appendChild(btn);
    });

    function paint() {
      lefts.forEach(function (btn, i) {
        btn.classList.toggle('sel', st.sel === i);
        btn.classList.toggle('done', st.map[i] != null && st.sel !== i);
      });
      rights.forEach(function (btn, j) {
        var used = false;
        for (var k in st.map) if (st.map[k] === j) used = true;
        btn.classList.toggle('used', used);
      });
      drawArrows();
    }

    function anchor(a, b2) {
      /* on vise le bord intérieur de chaque bouton (celui qui regarde l'autre
         colonne), pour que la flèche ne traverse jamais le texte */
      var rtl = a.left > b2.left;
      var ar = a.getBoundingClientRect ? a : null;
      return { rtl: rtl };
    }

    function drawArrows() {
      var box = grid.getBoundingClientRect();
      if (!box.width) return;
      svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
      svg.setAttribute('width', box.width);
      svg.setAttribute('height', box.height);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      Object.keys(st.map).forEach(function (i) {
        var j = st.map[i];
        var A = lefts[i] && lefts[i].getBoundingClientRect();
        var B = rights[j] && rights[j].getBoundingClientRect();
        if (!A || !B) return;
        var rightFirst = A.left > B.left;
        var x1, x2, y1, y2, mx, d;
        if (b.scene) {
          /* numeros sous l'image : la fleche part sous le numero et passe
             sous la rangee de numeros pour ne jamais la barrer */
          x1 = A.left + A.width / 2 - box.left;
          y1 = A.bottom + 3 - box.top;
          if (b.pins) {
            /* خط وصل نيشان من الرقم فوق العضو إلى بطاقة الاسم تحت الصورة */
            x2 = B.left + B.width / 2 - box.left;
            y2 = B.top - 2 - box.top;
            d = 'M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + (y1 + 34) + ' ' + x2 + ' ' + (y2 - 34) + ' ' + x2 + ' ' + y2;
          } else {
            x2 = (rightFirst ? B.right : B.left) - box.left;
            y2 = B.top + B.height / 2 - box.top;
            mx = (x1 + x2) / 2;
            d = 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + (y1 + 22) + ' ' + (x2 - 26) + ' ' + y2 + ' ' + x2 + ' ' + y2;
          }
        } else {
          x1 = (rightFirst ? A.left : A.right) - box.left;
          x2 = (rightFirst ? B.right : B.left) - box.left;
          y1 = A.top + A.height / 2 - box.top;
          y2 = B.top + B.height / 2 - box.top;
          mx = (x1 + x2) / 2;
          d = 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2;
        }
        var good = st.marked ? (b.right[j] === b.right[b.answer[i]]) : null;
        var col = st.marked ? (good ? '#1e9e5a' : '#d6455d') : 'currentColor';
        var path = document.createElementNS(NS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', col);
        path.setAttribute('stroke-width', '3');
        path.setAttribute('stroke-linecap', 'round');
        if (!st.marked) path.setAttribute('class', 'arrow-live');
        svg.appendChild(path);
        var ang = Math.atan2(y2 - y1, x2 - x1);
        var tip = document.createElementNS(NS, 'polygon');
        var p1 = (x2 - 11 * Math.cos(ang - 0.42)) + ',' + (y2 - 11 * Math.sin(ang - 0.42));
        var p2 = (x2 - 11 * Math.cos(ang + 0.42)) + ',' + (y2 - 11 * Math.sin(ang + 0.42));
        tip.setAttribute('points', x2 + ',' + y2 + ' ' + p1 + ' ' + p2);
        tip.setAttribute('fill', col);
        svg.appendChild(tip);
      });
    }

    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    wrap.appendChild(grid);
    wrap.appendChild(svg);
    wrap.appendChild(el('div', 'pair-note', FR() ? 'Touche un élément de la première colonne, puis son correspondant : l\'application trace la flèche.' : 'المس عنصرا من العمود الأول ثم العنصر المقابل له؛ يرسم التطبيق السهم بينهما.'));
    paint();
    R.onResize(wrap, drawArrows);
    requestAnimationFrame(drawArrows);
    setTimeout(drawArrows, 250);

    return {
      el: wrap,
      redraw: drawArrows,
      credit: function () {
        var good = 0;
        b.answer.forEach(function (j, i) { if (st.map[i] != null && b.right[st.map[i]] === b.right[j]) good++; });
        return good / b.answer.length;
      },
      answered: function () { return Object.keys(st.map).length > 0; },
      mark: function () {
        st.marked = true;
        st.sel = null;
        lefts.forEach(function (btn, i) {
          var ok = st.map[i] != null && b.right[st.map[i]] === b.right[b.answer[i]];
          btn.classList.add(ok ? 'done' : 'bad');
          btn.classList.remove('sel');
        });
        rights.forEach(function (btn, j) {
          btn.classList.remove('used');
          btn.classList.add('dim');
        });
        drawArrows();
      },
      fix: function () {
        /* le corrige nomme le mot, pas l'indice de la colonne */
        return (FR() ? 'Réponses : ' : 'الأجوبة: ') + b.answer.map(function (j, i) {
          var w = (b.right && b.right[j]) || (j + 1);
          return b.scene ? ((i + 1) + ' — ' + w) : (b.right ? (b.left[i] + ' — ' + w) : ((i + 1) + ' — ' + w));
        }).join(' · ');
      }
    };
  };

  /* ---------------- check (case à cocher, comme dans les pages d'origine) --- */
  /* une forme tapee en caractere (o, carre, triangle...) se dessine, elle ne s'ecrit pas */
  function picNode(pic, cls) {
    var sp = R.shapeFor && R.shapeFor(String(pic));
    if (sp && R.shapeSVG) {
      var box = el('div', cls + ' pic-shape');
      box.appendChild(R.shapeSVG(sp.s, sp.c, 96, sp.f !== 0));
      return box;
    }
    return el('div', cls, pic);
  }

  R.check = function (b, st, onChange) {
    var wrap = el('div');
    if (Array.isArray(b.items) && b.items.length) {
      if (b.pic) wrap.appendChild(picNode(b.pic, 'check-pic'));
      st.items = st.items || {};
      var rows = [];
      b.items.forEach(function (it, i) {
        var row = el('label', 'check-row');
        var box = el('input');
        box.type = 'checkbox';
        box.checked = !!st.items[i];
        box.onchange = function () { st.items[i] = box.checked; onChange(); };
        row.appendChild(box);
        var txt = el('span', 'check-txt');
        txt.dir = b.dir || 'ltr';
        txt.textContent = typeof it === 'string' ? it : (it.text || '');
        row.appendChild(txt);
        wrap.appendChild(row);
        rows.push({ row: row, box: box, i: i });
      });
      function want(i) { var it = b.items[i]; return typeof it === 'string' ? !!b.answers[i] : !!it.answer; }
      return {
        el: wrap,
        credit: function () {
          var good = 0;
          b.items.forEach(function (it, i) {
            /* une phrase qu'on n'a pas ouverte ne rapporte rien, sauf dans les
               exercices « je coche les phrases » où ne pas cocher est une réponse */
            if (st.items[i] == null && !b.emptyIsFalse) return;
            if (!!st.items[i] === want(i)) good++;
          });
          return good / b.items.length;
        },
        answered: function () { return Object.keys(st.items).length > 0; },
        mark: function () {
          rows.forEach(function (r) {
            r.box.disabled = true;
            var ok = !!st.items[r.i] === want(r.i);
            r.row.classList.add(ok ? 'ok' : 'no');
            if (!ok) r.box.checked = want(r.i);
          });
        },
        fix: function () {
          var bad = rows.filter(function (r) { return !!st.items[r.i] !== want(r.i); }).length;
          return bad ? (FR() ? 'Revois les phrases cochées' : 'راجع العبارات المعلَّمة') : '';
        }
      };
    }
    var row = el('label', 'check-row');
    var box = el('input');
    box.type = 'checkbox';
    box.checked = !!st.checked;
    box.onchange = function () { st.checked = box.checked; onChange(); };
    row.appendChild(box);
    var txt = el('span', 'check-txt');
    txt.dir = b.dir || 'ltr';
    txt.textContent = b.prompt || '';
    row.appendChild(txt);
    wrap.appendChild(row);
    return {
      el: wrap,
      credit: function () { return (st.checked ? 1 : 0) === (b.answer ? 1 : 0) ? 1 : 0; },
      answered: function () { return st.checked != null; },
      mark: function () {
        box.disabled = true;
        var ok = (st.checked ? 1 : 0) === (b.answer ? 1 : 0);
        row.classList.add(ok ? 'ok' : 'no');
        if (!ok) box.checked = !!b.answer;
      },
      fix: function () {
        var ok = (st.checked ? 1 : 0) === (b.answer ? 1 : 0);
        return ok ? '' : (FR() ? (b.answer ? 'Cette phrase doit être cochée ✔' : 'Phrase fausse : ne pas cocher') : (b.answer ? 'يجب تعليم العبارة ✔' : 'العبارة غير صحيحة، لا تُعلَّم'));
      }
    };
  };


  /* ---------------- réponses numériques proposées en pastilles -------------
     L'enfant choisit le résultat parmi quatre nombres visibles. La tablette
     numérique reste disponible derrière window.RAIDA_NUMPAD = true.        */
  R.numBank = function (ans) {
    var s = String(ans);
    var n = parseInt(s, 10);
    var out = [s];
    var cands = [];
    if (!isNaN(n)) {
      cands.push(String(n + 1), String(n - 1), String(n + 10), String(n - 10),
                 String(n + 2), String(n - 2), String(n + 20));
      var rev = s.split('').reverse().join('');
      if (rev !== s && parseInt(rev, 10) > 0) cands.push(rev);
      if (s.length > 1) cands.push(s.slice(0, -1) + '0');
    }
    for (var i = 0; i < cands.length && out.length < 4; i++) {
      if (cands[i] !== s && parseInt(cands[i], 10) >= 0 && out.indexOf(cands[i]) < 0) out.push(cands[i]);
    }
    var seed = 0;
    for (var k = 0; k < s.length; k++) seed += s.charCodeAt(k) * (k + 1);
    var rot = seed % out.length;
    return out.slice(rot).concat(out.slice(0, rot));
  };

  R.numUI = function (inst, groups, st, onChange, force) {
    if (!force && window.RAIDA_NUMPAD !== true) return inst;   /* clavier du telephone par defaut */
    var wrap = inst.el;
    function setInputs(inputs, value) {
      if (inputs.length === 1) {
        inputs[0].value = value;
        inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      var digits = String(value).split('');
      inputs.forEach(function (inp, i) {
        inp.value = digits[i] == null ? '' : digits[i];
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    groups.forEach(function (g) {
      g.inputs.forEach(function (i) { i.style.display = 'none'; i.classList.add('no-pad'); });
      var bank = R.numBank(g.answer);
      var row = el('div', 'opt-chips num-chips');
      g.btns = [];
      bank.forEach(function (v) {
        var c = el('button', 'opt-chip ltr', v);
        c.type = 'button';
        c.onclick = function () {
          if (st && st.locked) return;
          setInputs(g.inputs, v);
          g.btns.forEach(function (x) { x.classList.toggle('sel', x === c); });
          if (onChange) onChange();
        };
        g.btns.push(c);
        row.appendChild(c);
      });
      wrap.appendChild(row);
    });
    var oldMark = inst.mark;
    inst.mark = function () {
      oldMark.call(inst);
      groups.forEach(function (g) {
        g.btns.forEach(function (c) {
          c.disabled = true;
          if (c.textContent === String(g.answer)) c.classList.add('ok');
          else if (c.classList.contains('sel')) c.classList.add('no');
        });
      });
    };
    return inst;
  };

  /* ---------------- tap number pad ----------------
     Aucun clavier : chaque case numérique se remplit en appuyant sur les
     touches de la petite tablette affichée sous la question.               */
  R.pads = function (root) {
    if (window.RAIDA_NUMPAD === false) return;
    var inputs = [].slice.call(root.querySelectorAll('input')).filter(function (i) {
      var t = (i.type || 'text').toLowerCase();
      return (t === 'text' || t === 'number') && !i.disabled
        && !i.classList.contains('no-pad') && !i.classList.contains('free-text');
    });
    if (!inputs.length) return;
    var active = inputs[0];
    function mark() { inputs.forEach(function (i) { i.classList.toggle('pad-active', i === active); }); }
    inputs.forEach(function (i) {
      i.readOnly = true;
      i.inputMode = 'none';
      i.classList.add('tap-in');
      i.addEventListener('focus', function () { active = i; mark(); });
      i.addEventListener('click', function () { active = i; mark(); });
    });
    function fire(i) { i.dispatchEvent(new Event('input', { bubbles: true })); }
    var pad = el('div', 'tap-pad');
    function key(label, cls, fn) {
      var b = el('button', 'pad-k' + (cls ? ' ' + cls : ''), label);
      b.type = 'button';
      b.onclick = fn;
      pad.appendChild(b);
    }
    function put(d) {
      if (!active || active.disabled) return;
      var max = (active.maxLength > 0 && active.maxLength < 1000) ? active.maxLength : 99;
      if (active.value.length >= max) return;
      active.value += d;
      fire(active);
      var idx = inputs.indexOf(active);
      if (active.value.length >= max && idx >= 0 && inputs[idx + 1]) { active = inputs[idx + 1]; mark(); }
    }
    ['1','2','3','4','5','6','7','8','9'].forEach(function (d) { key(d, null, function () { put(d); }); });
    key('⌫', 'pad-del', function () { if (!active || active.disabled) return; active.value = active.value.slice(0, -1); fire(active); });
    key('0', null, function () { put('0'); });
    key('مسح', 'pad-clr', function () { if (!active || active.disabled) return; active.value = ''; fire(active); });
    mark();
    root.appendChild(pad);
  };

})();
