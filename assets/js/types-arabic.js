/* رائدة — Raida · Arabic exam blocks, the ones the eleven models need.
   They reproduce, in the app, the item kinds of the printed HTML file:
   tap-and-join, word bank, picture pairs, underline, arc, typed blanks,
   connectors, صرف banks, (ال) rows, written fields and dictation.
   Used only by the Arabic payload; the other subjects keep their own types. */
(function () {
  'use strict';
  var R = window.RAIDA_TYPES;
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function norm(v) { return R.norm(v == null ? '' : v); }
  var shuffle = R.shuffle;
  var NOTE = '✎ يُصَحَّحُ مَعَ الْأُسْتاذِ';

  /* ---------------- join a word to its opposite with a line ------------- */
  R.wmatch = function (b, st, onChange) {
    var wrap = el('div', 'ar-wmatch');
    var pairs = b.pairs || [];
    st.links = st.links || {};
    var lefts = pairs.map(function (p) { return p[0]; });
    var rights = shuffle(pairs.map(function (p) { return p[1]; }));
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'ar-lines');
    var cols = el('div', 'ar-cols');
    var colL = el('div', 'ar-col'), colR = el('div', 'ar-col');
    var lbtns = [], rbtns = [], picked = null;
    lefts.forEach(function (w, i) {
      var t = el('button', 'ar-w', w);
      t.type = 'button';
      t.onclick = function () {
        if (st.locked) return;
        picked = (picked === i) ? null : i;
        paint();
        onChange();
      };
      lbtns.push(t); colL.appendChild(t);
    });
    rights.forEach(function (w) {
      var t = el('button', 'ar-w', w);
      t.type = 'button';
      t.onclick = function () {
        if (st.locked || picked == null) return;
        var used = Object.keys(st.links).filter(function (k) { return st.links[k] === w; })[0];
        if (used != null) delete st.links[used];
        st.links[picked] = w;
        picked = null;
        paint();
        onChange();
      };
      rbtns.push(t); colR.appendChild(t);
    });
    cols.appendChild(colL); cols.appendChild(colR);
    wrap.appendChild(svg); wrap.appendChild(cols);
    function linkedTo(w) {
      return Object.keys(st.links).filter(function (k) { return st.links[k] === w; })[0];
    }
    function paint() {
      lbtns.forEach(function (t, i) { t.classList.toggle('sel', picked === i); });
      rbtns.forEach(function (t) {
        t.classList.toggle('sel', linkedTo(t.textContent) != null);
      });
      draw();
    }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var box = wrap.getBoundingClientRect();
      svg.setAttribute('viewBox', '0 0 ' + Math.max(1, box.width) + ' ' + Math.max(1, box.height));
      Object.keys(st.links).forEach(function (k) {
        var i = +k;
        var lb = lbtns[i]; if (!lb) return;
        var rb = rbtns.filter(function (t) { return t.textContent === st.links[k]; })[0];
        if (!rb) return;
        var a = lb.getBoundingClientRect(), c = rb.getBoundingClientRect();
        var x1 = a.left - box.left + (box.width > 0 ? 0 : 0);
        var y1 = a.top - box.top + a.height / 2;
        var x2 = c.left - box.left;
        var y2 = c.top - box.top + c.height / 2;
        if (box.width && (a.left > c.left)) { x1 = a.left - box.left; x2 = c.right - box.left; }
        var ln = document.createElementNS(NS, 'line');
        ln.setAttribute('x1', x1); ln.setAttribute('y1', y1);
        ln.setAttribute('x2', x2); ln.setAttribute('y2', y2);
        ln.setAttribute('stroke', st.locked ? (pairs[i][1] === st.links[k] ? '#2e9e57' : '#d1495b') : '#b4562b');
        ln.setAttribute('stroke-width', '3');
        ln.setAttribute('stroke-linecap', 'round');
        svg.appendChild(ln);
      });
    }
    setTimeout(draw, 30);
    window.addEventListener('resize', draw);
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        pairs.forEach(function (p, i) { if (st.links[i] === p[1]) good++; });
        return pairs.length ? good / pairs.length : 0;
      },
      answered: function () { return Object.keys(st.links).length > 0; },
      mark: function () {
        lbtns.forEach(function (t, i) {
          t.disabled = true;
          t.classList.add(st.links[i] === pairs[i][1] ? 'ok' : 'no');
        });
        rbtns.forEach(function (t) { t.disabled = true; });
        draw();
      },
      fix: function () {
        return pairs.map(function (p) { return p[0] + ' ≠ ' + p[1]; }).join(' · ');
      }
    };
  };

  /* ---------------- word bank + picture pairs (opbank) ------------------ */
  R.opbank = function (b, st, onChange) {
    var wrap = el('div', 'ar-opbank');
    st.vals = st.vals || {};
    var rows = b.rows || [];
    var bank = el('div', 'ar-bank');
    var chips = [], picked = null;
    (b.fixed ? (b.bank || []).slice() : shuffle((b.bank || []).slice())).forEach(function (w) {
      var c = el('button', 'ar-chip', w);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        picked = (picked === w) ? null : w;
        paint();
        onChange();
      };
      chips.push(c); bank.appendChild(c);
    });
    wrap.appendChild(el('div', 'ar-lbl', 'بَنْكُ الْكَلِمَاتِ'));
    wrap.appendChild(bank);
    var slots = [];
    rows.forEach(function (r, i) {
      var row = el('div', 'ar-opprow');
      var l = el('div', 'ar-ocard');
      if (r.imgs && r.imgs[0]) { var im = el('img'); im.src = r.imgs[0]; im.alt = ''; l.appendChild(im); }
      var sl = el('button', 'ar-slot' + (st.vals[i] ? ' f' : ''), st.vals[i] || '؟');
      sl.type = 'button';
      sl.onclick = function () {
        if (st.locked) return;
        if (picked) { st.vals[i] = picked; picked = null; }
        else st.vals[i] = '';
        paint(); onChange();
      };
      slots.push(sl);
      l.appendChild(sl);
      row.appendChild(l);
      row.appendChild(el('div', 'ar-neq', '≠'));
      var rr = el('div', 'ar-ocard');
      if (r.imgs && r.imgs[1]) { var im2 = el('img'); im2.src = r.imgs[1]; im2.alt = ''; rr.appendChild(im2); }
      rr.appendChild(el('span', 'ar-word', r.right || ''));
      row.appendChild(rr);
      wrap.appendChild(row);
    });
    function paint() {
      chips.forEach(function (c) {
        c.classList.toggle('sel', picked === c.textContent);
        var used = Object.keys(st.vals).some(function (k) { return st.vals[k] === c.textContent; });
        c.classList.toggle('used', used);
      });
      slots.forEach(function (s, i) {
        s.textContent = st.vals[i] || '؟';
        s.classList.toggle('f', !!st.vals[i]);
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        rows.forEach(function (r, i) { if (norm(st.vals[i]) === norm(r.answer)) good++; });
        return rows.length ? good / rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        slots.forEach(function (s, i) {
          s.disabled = true;
          s.classList.add(norm(st.vals[i]) === norm(rows[i].answer) ? 'ok' : 'no');
          if (norm(st.vals[i]) !== norm(rows[i].answer)) s.textContent = rows[i].answer;
        });
        chips.forEach(function (c) { c.disabled = true; });
      },
      fix: function () {
        return rows.map(function (r) { return r.answer; }).join(' · ');
      }
    };
  };

  /* ---------------- four words, three opposites each (opprows) ---------- */
  R.opprows = function (b, st, onChange) {
    var wrap = el('div', 'ar-rows');
    st.vals = st.vals || {};
    var btns = [];
    (b.rows || []).forEach(function (r, i) {
      var row = el('div', 'ar-row');
      row.appendChild(el('span', 'ar-pron', r.word));
      var box = el('div', 'ar-opts');
      (r.options || []).forEach(function (o) {
        var t = el('button', 'ar-opt', o);
        t.type = 'button';
        if (st.vals[i] === o) t.classList.add('sel');
        t.onclick = function () {
          if (st.locked) return;
          st.vals[i] = (st.vals[i] === o) ? null : o;
          btns.forEach(function (x) { if (x.i === i) x.t.classList.toggle('sel', st.vals[i] === x.t.textContent); });
          onChange();
        };
        btns.push({ i: i, t: t });
        box.appendChild(t);
      });
      row.appendChild(box);
      wrap.appendChild(row);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.rows || []).forEach(function (r, i) { if (st.vals[i] === r.answer) good++; });
        return (b.rows || []).length ? good / b.rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        btns.forEach(function (x) {
          x.t.disabled = true;
          var right = b.rows[x.i].answer;
          if (x.t.textContent === right) x.t.classList.add('ok');
          else if (st.vals[x.i] === x.t.textContent) x.t.classList.add('no');
        });
      },
      fix: function () { return b.rows.map(function (r) { return r.word + ' ≠ ' + r.answer; }).join(' · '); }
    };
  };

  /* ---------------- underline the visual words (multisel) --------------- */
  R.multisel = function (b, st, onChange) {
    var wrap = el('div', 'ar-underline');
    st.pick = st.pick || [];
    var chips = [];
    (b.fixed ? (b.options || []).slice() : shuffle((b.options || []).slice())).forEach(function (w) {
      var c = el('button', 'ar-uw', w);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        var k = st.pick.indexOf(w);
        if (k >= 0) st.pick.splice(k, 1); else st.pick.push(w);
        c.classList.toggle('under');
        onChange();
      };
      chips.push(c); wrap.appendChild(c);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0, bad = 0;
        st.pick.forEach(function (v) { if (b.answers.indexOf(v) >= 0) good++; else bad++; });
        return Math.max(0, good - bad) / (b.answers.length || 1);
      },
      answered: function () { return st.pick.length > 0; },
      mark: function () {
        chips.forEach(function (c) {
          c.disabled = true;
          var isY = b.answers.indexOf(c.textContent) >= 0;
          var picked = st.pick.indexOf(c.textContent) >= 0;
          c.classList.toggle('under', isY);
          if (isY) c.classList.add('ok');
          else if (picked) c.classList.add('no');
        });
      },
      fix: function () { return 'الكَلِماتُ الْبَصَرِيَّة: ' + b.answers.join(' · '); }
    };
  };

  /* ---------------- jumbled words with one extra word (orderx) ---------- */
  R.orderx = function (b, st, onChange) {
    var wrap = el('div', 'ar-orderx');
    st.slots = st.slots || [];
    var words = b.items || [];
    var n = (b.solution || []).length;
    var bank = el('div', 'ar-bank'), slotsRow = el('div', 'ar-slots');
    var chips = [];
    (b.fixed ? (b.pool || words.map(function (_, i) { return i; })) : shuffle(words.map(function (_, i) { return i; }))).forEach(function (i) {
      var c = el('button', 'ar-chip', words[i]);
      c.type = 'button';
      c.dataset.idx = i;
      c.onclick = function () {
        if (st.locked || st.slots.length >= n || c.classList.contains('used')) return;
        st.slots.push(i);
        c.classList.add('used');
        paint(); onChange();
      };
      chips.push(c); bank.appendChild(c);
    });
    function paint() {
      slotsRow.innerHTML = '';
      for (var k = 0; k < n; k++) {
        var s = el('button', 'ar-slot' + (st.slots[k] != null ? ' f' : ''),
          st.slots[k] != null ? words[st.slots[k]] : '…');
        s.type = 'button';
        (function (k) {
          s.onclick = function () {
            if (st.locked || st.slots[k] == null) return;
            var idx = st.slots[k];
            chips.forEach(function (c) { if (+c.dataset.idx === idx) c.classList.remove('used'); });
            st.slots.splice(k, 1);
            paint(); onChange();
          };
        })(k);
        slotsRow.appendChild(s);
      }
    }
    paint();
    wrap.appendChild(bank); wrap.appendChild(slotsRow);
    return {
      el: wrap,
      credit: function () {
        var sol = b.solution || [], good = 0;
        sol.forEach(function (w, i) { if (st.slots[i] != null && words[st.slots[i]] === w) good++; });
        return sol.length ? good / sol.length : 0;
      },
      answered: function () { return st.slots.length > 0; },
      mark: function () {
        var sol = b.solution || [];
        Array.prototype.forEach.call(slotsRow.children, function (s, i) {
          s.disabled = true;
          s.classList.add(st.slots[i] != null && words[st.slots[i]] === sol[i] ? 'ok' : 'no');
        });
      },
      fix: function () { return 'الجُمْلَة: ' + (b.solution || []).join(' '); }
    };
  };

  /* ---------------- the four stages of the story (arc) ------------------ */
  R.arc = function (b, st, onChange) {
    var wrap = el('div', 'ar-arc');
    var parts = b.parts || [];
    st.pics = st.pics || {};   /* row -> part index */
    st.sents = st.sents || {};
    var pickPic = null, pickSent = null;
    var rowsBox = el('div', 'ar-arcrows'), slotsP = [], slotsS = [];
    function downArrow() {
      var dn = el('div', 'ar-arcdown');
      var sv = document.createElementNS(NS, 'svg');
      sv.setAttribute('viewBox', '0 0 20 18');
      sv.setAttribute('width', '22');
      sv.setAttribute('height', '18');
      sv.setAttribute('aria-hidden', 'true');
      var stem = document.createElementNS(NS, 'rect');
      stem.setAttribute('x', '7.5'); stem.setAttribute('y', '0');
      stem.setAttribute('width', '5'); stem.setAttribute('height', '9.5');
      stem.setAttribute('rx', '2.5');
      stem.setAttribute('fill', 'currentColor');
      var head = document.createElementNS(NS, 'path');
      head.setAttribute('d', 'M2 8.5 L18 8.5 L10 17.5 Z');
      head.setAttribute('fill', 'currentColor');
      sv.appendChild(stem); sv.appendChild(head);
      dn.appendChild(sv);
      return dn;
    }
    parts.forEach(function (p, i) {
      var row = el('div', 'ar-arcrow');
      row.appendChild(el('span', 'ar-arclab', p.label));
      var sp = el('button', 'ar-slot ar-arcpic', '؟');
      sp.type = 'button';
      sp.onclick = function () {
        if (st.locked) return;
        if (pickPic != null) {
          Object.keys(st.pics).forEach(function (k) { if (st.pics[k] === pickPic) delete st.pics[k]; });
          st.pics[i] = pickPic; pickPic = null;
        } else delete st.pics[i];
        paint(); onChange();
      };
      var ss = el('button', 'ar-slot ar-arcsent', 'اِخْتَرْ جُمْلَةً');
      ss.type = 'button';
      ss.onclick = function () {
        if (st.locked) return;
        if (pickSent != null) {
          Object.keys(st.sents).forEach(function (k) { if (st.sents[k] === pickSent) delete st.sents[k]; });
          st.sents[i] = pickSent; pickSent = null;
        } else delete st.sents[i];
        paint(); onChange();
      };
      slotsP.push(sp); slotsS.push(ss);
      row.appendChild(sp); row.appendChild(ss);
      rowsBox.appendChild(row);
      if (i < parts.length - 1) rowsBox.appendChild(downArrow());
    });
    wrap.appendChild(rowsBox);
    var pbank = el('div', 'ar-bank ar-pbank'), sbank = el('div', 'ar-bank ar-sbank');
    var pchips = [], schips = [];
    (b.fixed ? (b.poolP || parts.map(function (_, i) { return i; })) : shuffle(parts.map(function (_, i) { return i; }))).forEach(function (i) {
      var c = el('button', 'ar-pic');
      c.type = 'button';
      var im = el('img'); im.src = parts[i].img; im.alt = ''; c.appendChild(im);
      c.onclick = function () {
        if (st.locked) return;
        pickPic = (pickPic === i) ? null : i;
        paint();
      };
      pchips.push({ i: i, c: c }); pbank.appendChild(c);
    });
    (b.fixed ? (b.poolS || parts.map(function (_, i) { return i; })) : shuffle(parts.map(function (_, i) { return i; }))).forEach(function (i) {
      var c = el('button', 'ar-sent', parts[i].sent);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        pickSent = (pickSent === i) ? null : i;
        paint();
      };
      schips.push({ i: i, c: c }); sbank.appendChild(c);
    });
    wrap.appendChild(pbank); wrap.appendChild(sbank);
    function paint() {
      slotsP.forEach(function (s, i) {
        var k = st.pics[i];
        s.innerHTML = '';
        if (k != null) {
          var im = el('img'); im.src = parts[k].img; im.alt = '';
          s.appendChild(im); s.classList.add('f');
        } else { s.textContent = '؟'; s.classList.remove('f'); }
      });
      slotsS.forEach(function (s, i) {
        var k = st.sents[i];
        s.textContent = k != null ? parts[k].sent : 'اِخْتَرْ جُمْلَةً';
        s.classList.toggle('f', k != null);
      });
      pchips.forEach(function (o) {
        var used = Object.keys(st.pics).some(function (k) { return st.pics[k] === o.i; });
        o.c.classList.toggle('used', used);
        o.c.classList.toggle('sel', pickPic === o.i);
      });
      schips.forEach(function (o) {
        var used = Object.keys(st.sents).some(function (k) { return st.sents[k] === o.i; });
        o.c.classList.toggle('used', used);
        o.c.classList.toggle('sel', pickSent === o.i);
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0, tot = 0;
        parts.forEach(function (_, i) {
          tot += 2;
          if (st.pics[i] === i) good++;
          if (st.sents[i] === i) good++;
        });
        return tot ? good / tot : 0;
      },
      answered: function () { return Object.keys(st.pics).length > 0 || Object.keys(st.sents).length > 0; },
      mark: function () {
        slotsP.forEach(function (s, i) { s.disabled = true; s.classList.add(st.pics[i] === i ? 'ok' : 'no'); });
        slotsS.forEach(function (s, i) { s.disabled = true; s.classList.add(st.sents[i] === i ? 'ok' : 'no'); });
        pchips.forEach(function (o) { o.c.disabled = true; });
        schips.forEach(function (o) { o.c.disabled = true; });
      },
      fix: function () {
        return parts.map(function (p) { return p.label + ': ' + p.sent; }).join(' · ');
      }
    };
  };

  /* ---------------- a blank inside the sentence (opfill) --------------- */
  R.opfill = function (b, st, onChange) {
    var wrap = el('div', 'ar-opfill');
    wrap.dir = 'rtl';
    var shown = el('div', 'ar-shown');
    (b.shown || []).forEach(function (seg) {
      if (seg.u) shown.appendChild(el('u', null, seg.u));
      else shown.appendChild(document.createTextNode(seg.t || ''));
    });
    wrap.appendChild(shown);
    var row = el('div', 'ar-shown ar-fillrow');
    var inp = null;
    (b.blank || []).forEach(function (seg) {
      if (seg.b) {
        inp = el('input', 'ar-in');
        inp.type = 'text';
        inp.dir = 'rtl';
        inp.autocomplete = 'off';
        inp.value = st.value || '';
        inp.oninput = function () { st.value = inp.value; onChange(); };
        row.appendChild(inp);
      } else row.appendChild(document.createTextNode(seg.t || ''));
    });
    wrap.appendChild(row);
    if (b.teacher) wrap.appendChild(el('div', 'ar-tnote', NOTE));
    return {
      el: wrap,
      credit: function () { return norm(st.value) === norm(b.answer) ? 1 : 0; },
      answered: function () { return !!(st.value && String(st.value).trim()); },
      mark: function () {
        if (inp) { inp.disabled = true; inp.classList.add(norm(st.value) === norm(b.answer) ? 'ok' : 'no'); }
      },
      fix: function () { return 'الجَواب: ' + b.answer; }
    };
  };

  /* ---------------- join two sentences with و / ثُمَّ (join) ----------- */
  R.join = function (b, st, onChange) {
    var wrap = el('div', 'ar-join');
    st.vals = st.vals || {};
    var btns = [];
    (b.rows || []).forEach(function (r, i) {
      var row = el('div', 'ar-jrow');
      row.dir = 'rtl';
      row.appendChild(el('span', 'ar-js', r.left));
      var box = el('div', 'ar-opts');
      (r.options || []).forEach(function (o) {
        var t = el('button', 'ar-opt', o);
        t.type = 'button';
        t.onclick = function () {
          if (st.locked) return;
          st.vals[i] = (st.vals[i] === o) ? null : o;
          btns.forEach(function (x) { if (x.i === i) x.t.classList.toggle('sel', st.vals[i] === x.t.textContent); });
          onChange();
        };
        btns.push({ i: i, t: t }); box.appendChild(t);
      });
      row.appendChild(box);
      row.appendChild(el('span', 'ar-js', r.right));
      wrap.appendChild(row);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.rows || []).forEach(function (r, i) { if (st.vals[i] === r.answer) good++; });
        return (b.rows || []).length ? good / b.rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        btns.forEach(function (x) {
          x.t.disabled = true;
          var right = b.rows[x.i].answer;
          if (x.t.textContent === right) x.t.classList.add('ok');
          else if (st.vals[x.i] === x.t.textContent) x.t.classList.add('no');
        });
      },
      fix: function () { return b.rows.map(function (r) { return r.answer; }).join(' · '); }
    };
  };

  /* ---------------- a sentence and its pronoun (sarftrans) ------------- */
  R.sarftrans = function (b, st, onChange) {
    var wrap = el('div', 'ar-sarftrans');
    st.vals = st.vals || {};
    var btns = [];
    (b.rows || []).forEach(function (r, i) {
      var box = el('div', 'ar-strow');
      box.dir = 'rtl';
      box.appendChild(el('div', 'ar-stgiv', r.given));
      var line = el('div', 'ar-stline');
      line.appendChild(el('span', 'ar-pron', r.pron));
      var opts = el('div', 'ar-opts');
      (r.options || []).forEach(function (o) {
        var t = el('button', 'ar-opt', o);
        t.type = 'button';
        t.onclick = function () {
          if (st.locked) return;
          st.vals[i] = (st.vals[i] === o) ? null : o;
          btns.forEach(function (x) { if (x.i === i) x.t.classList.toggle('sel', st.vals[i] === x.t.textContent); });
          onChange();
        };
        btns.push({ i: i, t: t }); opts.appendChild(t);
      });
      line.appendChild(opts);
      box.appendChild(line);
      wrap.appendChild(box);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.rows || []).forEach(function (r, i) { if (st.vals[i] === r.answer) good++; });
        return (b.rows || []).length ? good / b.rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        btns.forEach(function (x) {
          x.t.disabled = true;
          var right = b.rows[x.i].answer;
          if (x.t.textContent === right) x.t.classList.add('ok');
          else if (st.vals[x.i] === x.t.textContent) x.t.classList.add('no');
        });
      },
      fix: function () { return b.rows.map(function (r) { return r.pron + ': ' + r.answer; }).join(' · '); }
    };
  };

  /* ---------------- a verb bank and one gap per pronoun (sarfbank) ----- */
  R.sarfbank = function (b, st, onChange) {
    var wrap = el('div', 'ar-sarfbank');
    st.vals = st.vals || {};
    var chips = [], picked = null, slots = [];
    var bank = el('div', 'ar-bank');
    (b.fixed ? (b.bank || []).slice() : shuffle((b.bank || []).slice())).forEach(function (w) {
      var c = el('button', 'ar-chip', w);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        picked = (picked === w) ? null : w;
        paint(); onChange();
      };
      chips.push(c); bank.appendChild(c);
    });
    wrap.appendChild(el('div', 'ar-lbl', 'بَنْكُ الْأَفْعالِ'));
    wrap.appendChild(bank);
    var lines = el('div', 'ar-sarflines');
    (b.rows || []).forEach(function (r, i) {
      var row = el('div', 'ar-sarfline');
      row.dir = 'rtl';
      row.appendChild(el('span', 'ar-pron', r.pron));
      var sl = el('button', 'ar-slot' + (st.vals[i] ? ' f' : ''), st.vals[i] || '؟');
      sl.type = 'button';
      sl.onclick = function () {
        if (st.locked) return;
        if (picked) { st.vals[i] = picked; picked = null; }
        else st.vals[i] = '';
        paint(); onChange();
      };
      slots.push(sl);
      row.appendChild(sl);
      row.appendChild(el('span', 'ar-obj', r.obj || ''));
      lines.appendChild(row);
    });
    wrap.appendChild(lines);
    function paint() {
      chips.forEach(function (c) {
        c.classList.toggle('sel', picked === c.textContent);
        var used = Object.keys(st.vals).some(function (k) { return st.vals[k] === c.textContent; });
        c.classList.toggle('used', used);
      });
      slots.forEach(function (s, i) {
        s.textContent = st.vals[i] || '؟';
        s.classList.toggle('f', !!st.vals[i]);
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.rows || []).forEach(function (r, i) { if (norm(st.vals[i]) === norm(r.answer)) good++; });
        return (b.rows || []).length ? good / b.rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        slots.forEach(function (s, i) {
          s.disabled = true;
          s.classList.add(norm(st.vals[i]) === norm(b.rows[i].answer) ? 'ok' : 'no');
          if (norm(st.vals[i]) !== norm(b.rows[i].answer)) s.textContent = b.rows[i].answer;
        });
        chips.forEach(function (c) { c.disabled = true; });
      },
      fix: function () { return b.rows.map(function (r) { return r.pron + ': ' + r.answer; }).join(' · '); }
    };
  };

  /* ---------------- a pronoun and three forms (sarfrows) -------------- */
  R.sarfrows = function (b, st, onChange) {
    var wrap = el('div', 'ar-rows');
    st.vals = st.vals || {};
    var btns = [];
    (b.rows || []).forEach(function (r, i) {
      var row = el('div', 'ar-row');
      row.dir = 'rtl';
      row.appendChild(el('span', 'ar-pron', r.pron));
      var box = el('div', 'ar-opts');
      (r.options || []).forEach(function (o) {
        var t = el('button', 'ar-opt', o);
        t.type = 'button';
        t.onclick = function () {
          if (st.locked) return;
          st.vals[i] = (st.vals[i] === o) ? null : o;
          btns.forEach(function (x) { if (x.i === i) x.t.classList.toggle('sel', st.vals[i] === x.t.textContent); });
          onChange();
        };
        btns.push({ i: i, t: t }); box.appendChild(t);
      });
      row.appendChild(box);
      wrap.appendChild(row);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.rows || []).forEach(function (r, i) { if (st.vals[i] === r.answer) good++; });
        return (b.rows || []).length ? good / b.rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        btns.forEach(function (x) {
          x.t.disabled = true;
          var right = b.rows[x.i].answer;
          if (x.t.textContent === right) x.t.classList.add('ok');
          else if (st.vals[x.i] === x.t.textContent) x.t.classList.add('no');
        });
      },
      fix: function () { return b.rows.map(function (r) { return r.pron + ': ' + r.answer; }).join(' · '); }
    };
  };

  /* ---------------- (ال) : sun or moon letter (lamrows) --------------- */
  R.lamrows = function (b, st, onChange) {
    var wrap = el('div', 'ar-lam');
    st.vals = st.vals || {};
    var btns = [];
    (b.rows || []).forEach(function (r, i) {
      var row = el('div', 'ar-row');
      row.dir = 'rtl';
      row.appendChild(el('span', 'ar-pron', r.word));
      var box = el('div', 'ar-opts');
      ['شَمْسِيَّة', 'قَمَرِيَّة'].forEach(function (o) {
        var t = el('button', 'ar-opt', o);
        t.type = 'button';
        t.onclick = function () {
          if (st.locked) return;
          st.vals[i] = (st.vals[i] === o) ? null : o;
          btns.forEach(function (x) { if (x.i === i) x.t.classList.toggle('sel', st.vals[i] === x.t.textContent); });
          onChange();
        };
        btns.push({ i: i, t: t }); box.appendChild(t);
      });
      row.appendChild(box);
      wrap.appendChild(row);
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.rows || []).forEach(function (r, i) { if (st.vals[i] === r.answer) good++; });
        return (b.rows || []).length ? good / b.rows.length : 0;
      },
      answered: function () { return Object.keys(st.vals).length > 0; },
      mark: function () {
        btns.forEach(function (x) {
          x.t.disabled = true;
          var right = b.rows[x.i].answer;
          if (x.t.textContent === right) x.t.classList.add('ok');
          else if (st.vals[x.i] === x.t.textContent) x.t.classList.add('no');
        });
      },
      fix: function () { return b.rows.map(function (r) { return r.word + ': ' + r.answer; }).join(' · '); }
    };
  };

  /* ---------------- written fields, marked by the teacher ------------- */
  R.wfields = function (b) {
    var wrap = el('div', 'ar-wfields');
    wrap.dir = 'rtl';
    
    (b.rows || []).forEach(function (r) {
      var row = el('div', 'ar-wfrow');
      row.appendChild(el('span', 'ar-wfl', r.label));
      var inp = el('input', 'ar-in');
      inp.type = 'text';
      inp.dir = 'rtl';
      inp.placeholder = r.ph || '';
      inp.autocomplete = 'off';
      row.appendChild(inp);
      wrap.appendChild(row);
    });
    var field = wrap.querySelector('textarea, input');
    if (field) {
      field.value = st.val || '';
      field.oninput = function () { st.val = field.value; if (onChange) onChange(); };
    }
    wrap.appendChild(el('div', 'ar-tnote', NOTE));
    function credit() {
      var v = String(st.val || '').trim();
      if (!v) return 0;                       /* إنتاج فارغ يخسر النقط */
      if (!b.crit) return 0;                  /* بلا معايير: تنقيط الأستاذ */
      var words = v.split(/\s+/).filter(Boolean).length;
      var c = b.crit, score = 0, total = 0;
      if (c.min) { total++; if (words >= c.min) score++; else score += words / c.min; }
      (c.groups || []).forEach(function (g) {
        total++;
        var nv = v.replace(/[\u064B-\u0652]/g, '');
        if (g.some(function (w) { return nv.indexOf(String(w).replace(/[\u064B-\u0652]/g, '')) >= 0; })) score++;
      });
      return total ? score / total : 0;
    }
    return { el: wrap, credit: credit,
             answered: function () { return !!String(st.val || '').trim(); },
             mark: function () { if (field) field.disabled = true; },
             fix: function () { return b.model ? 'نموذج مقترح: ' + b.model : ''; } };
  };



  /* ---------------- who appears in the text: tap all the names --------- */
  R.namemulti = function (b, st, onChange) {
    var wrap = el('div', 'ar-names');
    wrap.dir = 'rtl';
    if (!Array.isArray(st.pick)) st.pick = [];
    var chips = [];
    (b.fixed ? (b.options || []).slice() : shuffle((b.options || []).slice())).forEach(function (w) {
      var c = el('button', 'ar-name', w);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        var k = st.pick.indexOf(w);
        if (k >= 0) st.pick.splice(k, 1); else st.pick.push(w);
        c.classList.toggle('sel');
        onChange();
      };
      chips.push(c); wrap.appendChild(c);
    });
    function exact() {
      var want = (b.answers || []).slice().sort().join('|');
      var got = st.pick.slice().sort().join('|');
      return want === got;
    }
    return {
      el: wrap,
      credit: function () { return exact() ? 1 : 0; },
      answered: function () { return st.pick.length > 0; },
      mark: function () {
        chips.forEach(function (c) {
          c.disabled = true;
          var isY = (b.answers || []).indexOf(c.textContent) >= 0;
          var picked = st.pick.indexOf(c.textContent) >= 0;
          if (isY) c.classList.add('ok');
          else if (picked) c.classList.add('no');
          c.classList.toggle('sel', false);
        });
      },
      fix: function () { return 'الشَّخْصِيَّات: ' + (b.answers || []).join(' · '); }
    };
  };

  /* ---------------- (أل): type the word with the article --------------- */
  function arnorm(v) {
    return String(v == null ? '' : v)
      .replace(/[\u064B-\u0652\u0640\u0670]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim();
  }
  R.alfill = function (b, st, onChange) {
    var wrap = el('div', 'ar-alfill');
    wrap.dir = 'rtl';
    if (!Array.isArray(st.vals)) st.vals = [];
    var rows = b.rows || [], inputs = [];
    rows.forEach(function (r, i) {
      var row = el('div', 'ar-alfrow');
      row.appendChild(el('span', 'ar-alfl', r.label));
      var inp = el('input', 'ar-in');
      inp.type = 'text';
      inp.dir = 'rtl';
      inp.autocomplete = 'off';
      inp.placeholder = 'مَعَ (أَل)';
      inp.value = st.vals[i] || '';
      inp.oninput = function () { st.vals[i] = inp.value; onChange(); };
      inputs.push(inp);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
    function ok(i) { return arnorm(st.vals[i]) === arnorm(rows[i].answer); }
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        rows.forEach(function (_, i) { if (ok(i)) good++; });
        return rows.length ? good / rows.length : 0;
      },
      answered: function () { return (st.vals || []).some(function (v) { return v && String(v).trim(); }); },
      mark: function () {
        inputs.forEach(function (inp, i) {
          inp.disabled = true;
          inp.classList.add(ok(i) ? 'ok' : 'no');
          if (!ok(i)) inp.value = rows[i].answer;
        });
      },
      fix: function () { return rows.map(function (r) { return r.answer; }).join(' · '); }
    };
  };

  /* ---------------- a written answer, marked by the teacher ----------- */
  R.openfield = function (b, st, onChange) {
    st = st || {};
    var wrap = el('div', 'ar-openfield');
    wrap.dir = 'rtl';
    
    if (b.rows && b.rows > 1) {
      var ta = el('textarea', 'ar-in');
      ta.rows = b.rows; ta.dir = 'rtl';
      ta.placeholder = b.ph || 'اُكْتُبْ هُنَا…';
      wrap.appendChild(ta);
    } else {
      var inp = el('input', 'ar-in');
      inp.type = 'text'; inp.dir = 'rtl';
      inp.placeholder = b.ph || 'اُكْتُبْ هُنَا…';
      inp.autocomplete = 'off';
      wrap.appendChild(inp);
    }
    var field = wrap.querySelector('textarea, input');
    if (field) {
      field.value = st.val || '';
      field.oninput = function () { st.val = field.value; if (onChange) onChange(); };
    }
    wrap.appendChild(el('div', 'ar-tnote', NOTE));
    function credit() {
      var v = String(st.val || '').trim();
      if (!v) return 0;                       /* إنتاج فارغ يخسر النقط */
      if (!b.crit) return 0;                  /* بلا معايير: تنقيط الأستاذ */
      var words = v.split(/\s+/).filter(Boolean).length;
      var c = b.crit, score = 0, total = 0;
      if (c.min) { total++; if (words >= c.min) score++; else score += words / c.min; }
      (c.groups || []).forEach(function (g) {
        total++;
        var nv = v.replace(/[\u064B-\u0652]/g, '');
        if (g.some(function (w) { return nv.indexOf(String(w).replace(/[\u064B-\u0652]/g, '')) >= 0; })) score++;
      });
      return total ? score / total : 0;
    }
    return { el: wrap, credit: credit,
             answered: function () { return !!String(st.val || '').trim(); },
             mark: function () { if (field) field.disabled = true; },
             fix: function () { return b.model ? 'نموذج مقترح: ' + b.model : ''; } };
  };

  /* ---------------- dictation: listen, reveal, write ------------------ */
  R.dictline = function (b) {
    var wrap = el('div', 'ar-dict');
    wrap.dir = 'rtl';
    
    var row = el('div', 'ar-dictrow');
    var say = el('button', 'q-say', '🔊 أَسْمَعُ الْجُمْلَة');
    say.type = 'button';
    say.onclick = function () { window.RAIDA_SPEAK(b.text, 'ar'); };
    row.appendChild(say);
    var rev = el('button', 'ar-reveal', '👁️ أَرَى الْجُمْلَة');
    rev.type = 'button';
    var shown = el('div', 'ar-shown ar-dicttext');
    shown.textContent = b.text;
    shown.style.display = 'none';
    rev.onclick = function () {
      shown.style.display = shown.style.display === 'none' ? 'block' : 'none';
    };
    row.appendChild(rev);
    wrap.appendChild(row);
    wrap.appendChild(shown);
    var ta = el('textarea', 'ar-in');
    ta.rows = 2; ta.dir = 'rtl';
    ta.placeholder = b.placeholder || 'أَكْتُبُ الْجُمْلَةَ هُنَا…';
    wrap.appendChild(ta);
    var field = wrap.querySelector('textarea, input');
    if (field) {
      field.value = st.val || '';
      field.oninput = function () { st.val = field.value; if (onChange) onChange(); };
    }
    wrap.appendChild(el('div', 'ar-tnote', NOTE));
    function credit() {
      var v = String(st.val || '').trim();
      if (!v) return 0;                       /* إنتاج فارغ يخسر النقط */
      if (!b.crit) return 0;                  /* بلا معايير: تنقيط الأستاذ */
      var words = v.split(/\s+/).filter(Boolean).length;
      var c = b.crit, score = 0, total = 0;
      if (c.min) { total++; if (words >= c.min) score++; else score += words / c.min; }
      (c.groups || []).forEach(function (g) {
        total++;
        var nv = v.replace(/[\u064B-\u0652]/g, '');
        if (g.some(function (w) { return nv.indexOf(String(w).replace(/[\u064B-\u0652]/g, '')) >= 0; })) score++;
      });
      return total ? score / total : 0;
    }
    return { el: wrap, credit: credit,
             answered: function () { return !!String(st.val || '').trim(); },
             mark: function () { if (field) field.disabled = true; },
             fix: function () { return b.model ? 'نموذج مقترح: ' + b.model : ''; } };
  };

  /* ---------------- the listening passage, hidden behind the parent --- */
  R.listenpass = function (b) {
    var wrap = el('div', 'ar-listen');
    wrap.dir = 'rtl';
    var say = el('button', 'q-say', '🔊 أَسْمَعُ النَّصَّ');
    say.type = 'button';
    say.onclick = function () { window.RAIDA_SPEAK(b.text, 'ar'); };
    wrap.appendChild(say);
    var pp = el('button', 'ar-reveal', 'يَقْرَؤُهُ وَلِيُّ الْأَمْرِ');
    pp.type = 'button';
    var box = el('div', 'ar-pshow');
    box.style.display = 'none';
    if (b.title) box.appendChild(el('div', 'ar-pstit', b.title));
    var p = el('p', null, b.text);
    box.appendChild(p);
    var close = el('button', 'ar-reveal', 'إِغْلاقُ النَّصِّ');
    close.type = 'button';
    close.onclick = function () { box.style.display = 'none'; };
    box.appendChild(close);
    pp.onclick = function () { box.style.display = box.style.display === 'none' ? 'block' : 'none'; };
    wrap.appendChild(pp);
    wrap.appendChild(box);
    return { el: wrap, credit: function () { return 0; }, answered: function () { return false; },
             mark: function () { }, fix: function () { return ''; } };
  };
})();
