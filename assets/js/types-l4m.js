(function () {
  'use strict';
  var R = window.RAIDA_TYPES;
  if (!R) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function NS() { return 'http://www.w3.org/2000/svg'; }
  function sv(tag, at) {
    var n = document.createElementNS(NS(), tag);
    Object.keys(at || {}).forEach(function (k) { n.setAttribute(k, at[k]); });
    return n;
  }
  function fr() { return document.documentElement.lang === 'fr' || /(^|\s)fr(\s|$)/.test(document.body.className); }

  /* ---------- أختار كل الأشكال الصحيحة (صور) ---------- */
  R.figmulti = function (b, st, onChange) {
    if (b.hotspots && b.hotspots.img) {
      var hw = el('div', 'hs-wrap'), box = el('div', 'hs-box');
      var img = el('img', 'hs-img'); img.src = b.hotspots.img; img.alt = ''; img.draggable = false;
      box.appendChild(img);
      var regs = b.hotspots.regions || [];
      st.pick = st.pick || {};
      var rbtns = regs.map(function (r, i) {
        var d = el('button', 'hs-region'); d.type = 'button';
        d.style.left = r.x + '%'; d.style.top = r.y + '%';
        d.style.width = r.w + '%'; d.style.height = r.h + '%';
        if (r.label) d.setAttribute('aria-label', r.label);
        d.onclick = function (e) {
          if (st.locked) return;
          if (e) { e.stopPropagation(); e.preventDefault(); }
          if (st.pick[i]) delete st.pick[i]; else st.pick[i] = 1;
          paintH(); onChange();
        };
        box.appendChild(d); return d;
      });
      function paintH() { rbtns.forEach(function (d, i) { d.classList.toggle('sel', !!st.pick[i]); }); }
      paintH(); hw.appendChild(box);
      return {
        el: hw,
        credit: function () {
          if (!Object.keys(st.pick).length) return 0;
          var good = 0;
          regs.forEach(function (r, i) { if (!!r.ok === !!st.pick[i]) good++; });
          return regs.length ? good / regs.length : 0;
        },
        answered: function () { return Object.keys(st.pick).length > 0; },
        mark: function () {
          rbtns.forEach(function (d, i) {
            d.disabled = true; d.classList.remove('sel');
            if (regs[i].ok) d.classList.add('ok');
            else if (st.pick[i]) d.classList.add('no');
          });
        },
        fix: function () {
          var ok = regs.filter(function (r) { return r.ok; }).map(function (r) { return r.label; });
          return (fr() ? 'Les bonnes figures : ' : 'العناصر الصحيحة: ') + ok.join('، ');
        }
      };
    }
    var wrap = el('div', 'figmulti');
    var pics = b.pics || [];
    st.pick = st.pick || {};
    var boxes = [];
    pics.forEach(function (o, i) {
      var btn = el('button', 'fmpic');
      btn.type = 'button';
      var art = el('div', 'fm-art');
      art.innerHTML = o.src;
      btn.appendChild(art);
      if (o.label) btn.appendChild(el('div', 'fm-label', o.label));
      var badge = el('span', 'fmbadge');
      btn.appendChild(badge);
      btn.onclick = function () {
        if (st.locked) return;
        if (st.pick[i]) delete st.pick[i]; else st.pick[i] = 1;
        paint(); onChange();
      };
      boxes.push({ btn: btn, badge: badge });
      wrap.appendChild(btn);
    });
    function paint() {
      boxes.forEach(function (o, i) {
        var on = !!st.pick[i];
        o.btn.classList.toggle('sel', on);
        o.badge.className = 'fmbadge' + (on ? ' on' : '');
        o.badge.textContent = on ? '\u2713' : '';
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0, total = 0;
        if (!Object.keys(st.pick).length) return 0;
        if (!Object.keys(st.pick).length) return 0;
        if (!Object.keys(st.pick).length) return 0;
        pics.forEach(function (o, i) {
          total++;
          var want = !!o.ok, got = !!st.pick[i];
          if (want === got) good++;
        });
        return total ? good / total : 0;
      },
      answered: function () { return Object.keys(st.pick).length > 0; },
      mark: function () {
        boxes.forEach(function (o, i) {
          o.btn.disabled = true;
          o.btn.classList.remove('sel');
          var want = !!pics[i].ok, got = !!st.pick[i];
          o.badge.className = 'fmbadge ' + (want ? 'ok' : (got ? 'no' : ''));
          o.badge.textContent = want ? '\u2713' : (got ? '\u2717' : '');
          if (want) o.btn.classList.add('ok');
          else if (got) o.btn.classList.add('no');
        });
      },
      fix: function () {
        var n = pics.filter(function (o) { return o.ok; }).length;
        return (fr() ? 'Les bonnes figures : ' : 'الأشكال الصحيحة: ') + n;
      }
    };
  };

  /* ---------- أرسم على الشبكة ---------- */
  R.griddraw = function (b, st, onChange) {
    var wrap = el('div', 'ggrid-wrap');
    var n = b.n || 6, side = b.side || 3;
    st.on = st.on || {};
    var grid = el('div', 'ggrid');
    grid.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
    var cells = [];
    for (var i = 0; i < n * n; i++) {
      (function (k) {
        var c = el('button', 'gcell');
        c.type = 'button';
        c.onclick = function () {
          if (st.locked) return;
          if (st.on[k]) delete st.on[k]; else st.on[k] = 1;
          c.classList.toggle('on');
          onChange();
        };
        cells.push(c);
        grid.appendChild(c);
      })(i);
    }
    wrap.appendChild(grid);
    function good() {
      var idx = Object.keys(st.on).map(Number);
      if (idx.length !== side * side) return false;
      var rr = idx.map(function (k) { return Math.floor(k / n); });
      var cc = idx.map(function (k) { return k % n; });
      var r0 = Math.min.apply(null, rr), r1 = Math.max.apply(null, rr);
      var c0 = Math.min.apply(null, cc), c1 = Math.max.apply(null, cc);
      if ((r1 - r0 + 1) !== side || (c1 - c0 + 1) !== side) return false;
      for (var r = r0; r <= r1; r++) for (var c = c0; c <= c1; c++) if (!st.on[r * n + c]) return false;
      return true;
    }
    return {
      el: wrap,
      credit: function () { return good() ? 1 : 0; },
      answered: function () { return Object.keys(st.on).length > 0; },
      mark: function () {
        var ok = good();
        cells.forEach(function (c) { c.disabled = true; });
        wrap.classList.add(ok ? 'ok' : 'no');
      },
      fix: function () {
        return fr() ? ('Un carré de ' + side + ' × ' + side + ' cases.') : ('مربع ضلعه ' + side + ' مربعات.');
      }
    };
  };

  /* ---------- أصل بين نقطتين ---------- */
  R.dotjoin = function (b, st, onChange) {
    var wrap = el('div', 'dj-wrap');
    var svg = sv('svg', { viewBox: '0 0 300 180', preserveAspectRatio: 'xMidYMid meet', 'class': 'dj-svg' });
    (b.lines || []).forEach(function (l) {
      svg.appendChild(sv('line', { x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, stroke: '#12203a', 'stroke-width': 3 }));
    });
    if (b.lineLabel) {
      var lb = sv('text', { x: 8, y: (b.lineLabel.y || 36), 'font-size': 19, 'font-weight': 700, fill: '#12203a' });
      lb.textContent = b.lineLabel.text || 'P';
      svg.appendChild(lb);
    }
    st.sel = st.sel || '';
    st.pair = st.pair || '';
    var drawn = null;
    var dots = [];
    (b.dots || []).forEach(function (d) {
      var c = sv('circle', { cx: d.x, cy: d.y, r: 9, 'class': 'dj-dot', 'data-p': d.p });
      c.onclick = function () {
        if (st.locked) return;
        if (st.sel === d.p) { st.sel = ''; paint(); onChange(); return; }
        if (!st.sel) { st.sel = d.p; paint(); onChange(); return; }
        var first = dots.filter(function (x) { return x.p === st.sel; })[0];
        if (drawn && drawn.parentNode) drawn.parentNode.removeChild(drawn);
        drawn = sv('line', {
          x1: first.x, y1: first.y, x2: d.x, y2: d.y,
          stroke: '#0f766e', 'stroke-width': 4, 'stroke-linecap': 'round', 'class': 'dj-drawn'
        });
        svg.appendChild(drawn);
        st.pair = [st.sel, d.p].sort().join('-');
        st.sel = '';
        paint(); onChange();
      };
      var t = sv('text', { x: d.x + 12, y: d.y - 10, 'font-size': 15, 'font-weight': 700, fill: '#12203a' });
      t.textContent = d.p;
      t.style.pointerEvents = 'none';
      dots.push({ p: d.p, x: d.x, y: d.y, el: c });
      svg.appendChild(c);
      svg.appendChild(t);
    });
    function paint() {
      dots.forEach(function (d) { d.el.classList.toggle('sel', st.sel === d.p); });
    }
    paint();
    wrap.appendChild(svg);
    return {
      el: wrap,
      credit: function () {
        var want = (b.answer || []).slice().sort().join('|');
        return st.pair && want.indexOf(st.pair) >= 0 ? 1 : 0;
      },
      answered: function () { return !!st.pair; },
      mark: function () {
        var ok = this.credit() === 1;
        if (drawn) drawn.setAttribute('stroke', ok ? '#15803d' : '#b91c1c');
        wrap.classList.add(ok ? 'ok' : 'no');
      },
      fix: function () {
        return (fr() ? 'Le bon trait : ' : 'الخط الصحيح: ') + (b.answer || []).join(' · ');
      }
    };
  };

  /* ---------- ألوّن الأجزاء ---------- */
  R.cells = function (b, st, onChange) {
    var wrap = el('div', 'cells-wrap');
    var colors = b.colors || [];
    st.c = st.c || {};
    st.pick = st.pick || '1';
    if (colors.length > 1) {
      var bar = el('div', 'cells-bar');
      colors.forEach(function (o, i) {
        var sw = el('button', 'cells-sw sw' + (i + 1), o.name);
        sw.type = 'button';
        sw.onclick = function () {
          if (st.locked) return;
          st.pick = String(i + 1);
          Array.prototype.forEach.call(bar.children, function (x) { x.classList.remove('on'); });
          sw.classList.add('on');
        };
        if (st.pick === String(i + 1)) sw.classList.add('on');
        bar.appendChild(sw);
      });
      wrap.appendChild(bar);
    }
    var row = el('div', 'cells-row');
    var boxes = [];
    (b.items || []).forEach(function (label, i) {
      var c = el('button', 'cells-cell', label);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        st.c[i] = (st.c[i] === st.pick) ? '0' : st.pick;
        paint();
        onChange();
      };
      boxes.push(c);
      row.appendChild(c);
    });
    wrap.appendChild(row);
    function paint() {
      boxes.forEach(function (c, i) {
        var v = st.c[i] || '0';
        c.className = 'cells-cell' + (v === '1' ? ' c1' : v === '2' ? ' c2' : '');
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var key = b.answer || [];
        if (key.length !== boxes.length) return 0;
        var good = 0;
        key.forEach(function (k, i) { if ((st.c[i] || '0') === k) good++; });
        return good / key.length;
      },
      answered: function () { return Object.keys(st.c).length > 0; },
      mark: function () {
        boxes.forEach(function (c, i) {
          c.disabled = true;
          var want = (b.answer || [])[i] || '0';
          var got = st.c[i] || '0';
          c.classList.add(want === got ? 'ok' : 'no');
        });
      },
      fix: function () {
        return fr() ? 'Compare avec le modèle.' : 'قارن مع النموذج.';
      }
    };
  };
})();

(function () {
  'use strict';
  var R = window.RAIDA_TYPES;
  if (!R) return;
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- تصنيف مع كلمات دخيلة تبقى فالبنك ---------- */
  R.sortx = function (b, st, onChange) {
    var wrap = el('div', 'sortx');
    var zones = b.zones || [];
    /* items: [{w,g}] or [word, zone] pairs (islamic/soc stage4 data);
       g = -1 pour un intrus. Normalise: array items rendered empty chips. */
    var items = (b.items || []).map(function (it) {
      return Array.isArray(it) ? { w: it[0], g: it[1] } : it;
    });
    st.place = st.place || {};
    st.sel = null;
    wrap.appendChild(el('div', 'sortx-hint', 'اضغط على الكلمة أولا، ثم اضغط على العمود المناسب لها في الجدول.'));
    var pool = el('div', 'pool');
    var boxes = zones.map(function (z) {
      var box = el('div', 'zone-box');
      box.appendChild(el('div', 'zt', z));
      var body = el('div', 'zone-items');
      box.appendChild(body);
      box.onclick = function () {
        if (st.locked || st.sel == null) return;
        st.place[st.sel] = box.dataset.z;
        st.sel = null;
        paint();
        onChange();
      };
      box.dataset.z = String(zones.indexOf(z));
      wrap.appendChild(box);
      return body;
    });
    var chips = [];
    var order = items.map(function (_, i) { return i; });
    for (var si = order.length - 1; si > 0; si--) {
      var sj = Math.floor(Math.random() * (si + 1)), stmp = order[si];
      order[si] = order[sj]; order[sj] = stmp;
    }
    order.forEach(function (i) {
      var it = items[i];
      var c = el('button', 'chip', it.w);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        if (st.place[i] != null) { delete st.place[i]; st.sel = null; }
        else st.sel = (st.sel === i) ? null : i;
        paint();
        onChange();
      };
      chips[i] = c;
    });
    function paint() {
      pool.innerHTML = '';
      boxes.forEach(function (b2) { b2.innerHTML = ''; });
      chips.forEach(function (c, i) {
        c.classList.toggle('sel', st.sel === i);
        if (st.place[i] != null) boxes[+st.place[i]].appendChild(c);
        else pool.appendChild(c);
      });
    }
    wrap.insertBefore(pool, wrap.firstChild);
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        items.forEach(function (it, i) {
          var want = it.g, got = st.place[i] == null ? -1 : +st.place[i];
          if (want === got) good++;
        });
        return items.length ? good / items.length : 0;
      },
      answered: function () { return Object.keys(st.place).length > 0; },
      mark: function () {
        chips.forEach(function (c, i) {
          c.disabled = true;
          var want = items[i].g, got = st.place[i] == null ? -1 : +st.place[i];
          c.classList.add(want === got ? 'ok' : 'no');
        });
      },
      fix: function () {
        var parts = [];
        zones.forEach(function (z, zi) {
          var ws = items.filter(function (it) { return it.g === zi; }).map(function (it) { return it.w; });
          if (ws.length) parts.push(z + ': ' + ws.join(' · '));
        });
        return parts.join(' | ');
      }
    };
  };

  /* ---------- معجم مصور / ملخص بالصور (قراءة فقط) ---------- */
  R.gallery = function (b) {
    var wrap = el('div', 'gallery');
    if (b.title) wrap.appendChild(el('div', 'gal-t', b.title));
    var grid = el('div', 'gal-grid');
    (b.items || []).forEach(function (it) {
      var cell = el('div', 'gal-cell' + (it.wide ? ' gal-wide' : ''));
      if (it.src) {
        var im = el('img');
        im.src = it.src;
        im.alt = it.label || '';
        im.loading = 'lazy';
        cell.appendChild(im);
      }
      if (it.label) cell.appendChild(el('span', 'gal-w', it.label));
      grid.appendChild(cell);
    });
    wrap.appendChild(grid);
    return {
      el: wrap,
      credit: function () { return 0; },
      answered: function () { return true; },
      mark: function () { },
      fix: function () { return ''; }
    };
  };

  /* ---------- بطاقات ملخص مصور مفصلة (قراءة فقط) ---------- */
  R.kcards = function (b) {
    var wrap = el('div', 'kcards');
    (b.cards || []).forEach(function (c) {
      var card = el('div', 'kc'); card.dir = 'rtl';
      if (b.chip) card.appendChild(el('span', 'kc-chip', b.chip));
      var head = el('div', 'kc-head');
      if (b.girl) { var gi = el('img'); gi.src = b.girl; gi.alt = ''; head.appendChild(gi); }
      var rib = el('div', 'kc-rib'); rib.appendChild(el('span', 'kc-tt', c.title || '')); head.appendChild(rib);
      if (b.boy) { var bi = el('img'); bi.src = b.boy; bi.alt = ''; head.appendChild(bi); }
      card.appendChild(head);
      if (c.sub) card.appendChild(el('div', 'kc-sub', c.sub));
      if (c.verse && c.verse.src) {
        var fig = el('figure', 'kc-verse'); var im = el('img');
        im.src = c.verse.src; im.alt = c.verse.label || ''; im.loading = 'lazy';
        fig.appendChild(im);
        if (c.verse.label) fig.appendChild(el('figcaption', '', c.verse.label));
        card.appendChild(fig);
      }
      if (c.intro) card.appendChild(el('div', 'kc-intro', c.intro));
      if (c.bubble) card.appendChild(el('div', 'kc-bubble', c.bubble));
      if (c.note) card.appendChild(el('div', 'kc-note', c.note));
      var body = el('div', 'kc-body');
      (c.panels || []).forEach(function (pn) {
        var p = el('div', 'kc-pn');
        p.style.setProperty('--tp', pn.bg || '#eef4fb'); p.style.setProperty('--tb', pn.bd || '#c9d9ee');
        p.appendChild(el('span', 'kc-lb', pn.label || ''));
        if (pn.text) { var tx = el('div', 'kc-tx', pn.text); tx.style.whiteSpace = 'pre-line'; p.appendChild(tx); }
        (pn.images || []).forEach(function (im) {
          var fig = el('figure', 'kc-fig'); var ii = el('img');
          ii.src = im.src; ii.alt = im.label || pn.label || ''; ii.loading = 'lazy';
          fig.appendChild(ii); p.appendChild(fig);
        });
        (pn.rows || []).forEach(function (r) {
          var row = el('div', 'kc-rw');
          if (r.t) row.appendChild(el('span', 'kc-t', r.t));
          row.appendChild(el('span', 'kc-v', r.v || ''));
          p.appendChild(row);
        });
        body.appendChild(p);
      });
      card.appendChild(body);
      if (c.remember) {
        var rem = el('div', 'kc-rem');
        rem.appendChild(el('span', 'kc-tab', 'أَتَذَكَّرُ'));
        rem.appendChild(document.createTextNode(c.remember));
        card.appendChild(rem);
      }
      wrap.appendChild(card);
    });
    return { el: wrap, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------- original pictured-summary card HTML (read-only) ---------- */
  R.khtml = function (b) {
    var wrap = el('div', 'khtml'); wrap.dir = 'rtl'; wrap.innerHTML = b.html || '';
    return { el: wrap, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------- lesson index: tap a lesson, open its exercises ---------- */
  R.lessonindex = function (b) {
    var wrap = el('div', 'idx'); wrap.dir = 'rtl';
    if (b.note) wrap.appendChild(el('div', 'idxnote', b.note));
    (b.items || []).forEach(function (it) {
      var row = el('button', 'idxrow'); row.type = 'button';
      row.appendChild(el('span', 'idxnum', String(it.n)));
      row.appendChild(el('span', 'idxt', it.title));
      row.onclick = function () {
        var raw = window.RAIDA_RAW || [], mi = -1, stage = 12, sid = 'arabic';
        raw.forEach(function (s) {
          ['stage4','stage3','stage2'].forEach(function (k) {
            var ms = s[k] && s[k].models; if (!ms) return;
            ms.forEach(function (mm, i) { if (mm.id === it.target) { mi = i; sid = s.id; stage = k === 'stage4' ? 12 : k === 'stage3' ? 7 : 2; } });
          });
        });
        if (mi >= 0) location.hash = '#/s' + stage + '/' + sid + '/m/' + mi;
      };
      wrap.appendChild(row);
    });
    return { el: wrap, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------- written-summary table (read-only, phone-safe) ---------- */
  R.sumtable = function (b) {
    var wrap = el('div', 'sumtable-wrap'); wrap.dir = 'rtl';
    var t = el('table', 'sumtable');
    if ((b.head || []).length) {
      var tr = el('tr');
      b.head.forEach(function (h) { tr.appendChild(el('th', null, h)); });
      t.appendChild(tr);
    }
    (b.rows || []).forEach(function (r) {
      var tr = el('tr');
      r.forEach(function (c) { tr.appendChild(el('td', null, c)); });
      t.appendChild(tr);
    });
    wrap.appendChild(t);
    return { el: wrap, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------- حل المسألة (2027-01-02، طلب سفيان): نص كبير واضح، لا اقتراحات
     جاهزة — الطفل يبني الحل بنفسه: مخطط الكل/الجزء فارغ إن وجد، خانات
     عمليات فارغة بعدد ما تحتاجه المسألة (واحدة/جوج/ثلاثة)، كل عملية
     أفقية أو عمودية، أزرار + − × ÷ على الجنب تملأ خانة الإشارة المحددة،
     والحل بجملة في خانة فارغة. التصحيح: الكل دقيق والجزآن بأي ترتيب،
     العملية بإشارة وعددين (تبادل العددين مقبول في + و×) ونتيجة، والجملة
     يجب أن تحمل العدد الصحيح والوحدة — لا يفحص صياغة الجملة نفسها. */
  R.problem = function (b, st, onChange) {
    var ops = b.ops || [];
    st.ops = st.ops || ops.map(function () { return { a: '', sg: '', b: '', r: '', mode: 'h' }; });
    st.bar = st.bar || ['', '', ''];
    if (st.sentence == null) st.sentence = '';
    if (st.active == null) st.active = 0;
    function lat(v) {
      return String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);
      }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); });
    }
    function num(v) { var s = lat(v).replace(/[\s,]/g, ''); return s === '' ? null : Number(s); }
    function numEq(v, want) { var n = num(v); return n != null && isFinite(n) && n === Number(want); }
    var wrap = el('div', 'prob');
    wrap.dir = 'rtl';
    wrap.appendChild(el('div', 'prob-text', b.text || b.prompt || ''));
    var layout = el('div', 'prob-layout');
    var main = el('div', 'prob-main');
    layout.appendChild(main);
    var rail = el('div', 'prob-rail');
    rail.setAttribute('aria-label', 'أزرار العمليات');
    ['+', '−', '×', '÷'].forEach(function (sg) {
      var btn = el('button', 'prob-rail-btn', sg);
      btn.type = 'button';
      btn.setAttribute('aria-label', 'إشارة ' + sg);
      btn.onclick = function () {
        if (st.locked) return;
        var i = st.active;
        if (i == null || !st.ops[i]) i = st.ops.findIndex(function (o) { return !o.sg; });
        if (i < 0) i = 0;
        st.ops[i].sg = sg;
        st.active = i;
        paintSigns();
        onChange();
      };
      rail.appendChild(btn);
    });
    layout.appendChild(rail);
    wrap.appendChild(layout);

    var barInputs = [];
    if (b.bar) {
      main.appendChild(el('div', 'prob-step', 'أمثّل المسألة:'));
      var bar = el('div', 'bar-model');
      [['الكل', 'bar-whole', 0], ['الجزء 1', '', 1], ['الجزء 2', '', 2]].forEach(function (cfg) {
        var cell = el('div', 'bar-cell ' + cfg[1]);
        cell.appendChild(el('div', 'bar-lab', cfg[0]));
        var inp = el('input', 'blank-in prob-bar-in');
        inp.type = 'text'; inp.inputMode = 'numeric'; inp.autocomplete = 'off';
        inp.setAttribute('aria-label', cfg[0]);
        inp.value = st.bar[cfg[2]] || '';
        inp.oninput = function () { st.bar[cfg[2]] = inp.value; onChange(); };
        cell.appendChild(inp);
        bar.appendChild(cell);
        barInputs[cfg[2]] = inp;
      });
      main.appendChild(bar);
    }

    main.appendChild(el('div', 'prob-step',
      ops.length > 1 ? 'أنجز العمليات:' : 'أنجز العملية:'));
    var signBtns = [], opInputs = [];
    ops.forEach(function (want, i) {
      var box = el('div', 'prob-op' + (st.ops[i].mode === 'v' ? ' vert' : ''));
      var head = el('div', 'prob-op-head');
      head.appendChild(el('span', 'prob-op-lab', 'العملية ' + (i + 1)));
      var tog = el('div', 'prob-mode');
      [['h', 'أفقية'], ['v', 'عمودية']].forEach(function (cfg) {
        var mb = el('button', 'prob-mode-btn' + (st.ops[i].mode === cfg[0] ? ' sel' : ''), cfg[1]);
        mb.type = 'button';
        mb.onclick = function () {
          if (st.locked) return;
          st.ops[i].mode = cfg[0];
          box.classList.toggle('vert', cfg[0] === 'v');
          tog.querySelectorAll('.prob-mode-btn').forEach(function (x, xi) {
            x.classList.toggle('sel', xi === (cfg[0] === 'v' ? 1 : 0));
          });
          onChange();
        };
        tog.appendChild(mb);
      });
      head.appendChild(tog);
      box.appendChild(head);
      var row = el('div', 'prob-op-row');
      row.dir = 'ltr';
      function mkIn(key, label) {
        var inp = el('input', 'prob-in prob-in-' + key);
        inp.type = 'text'; inp.inputMode = 'numeric'; inp.autocomplete = 'off';
        inp.setAttribute('aria-label', label + ' — العملية ' + (i + 1));
        inp.value = st.ops[i][key] || '';
        inp.oninput = function () { st.ops[i][key] = inp.value; onChange(); };
        return inp;
      }
      var inA = mkIn('a', 'العدد الأول');
      var inB = mkIn('b', 'العدد الثاني');
      var inR = mkIn('r', 'النتيجة');
      var sgBtn = el('button', 'prob-sign', st.ops[i].sg || '؟');
      sgBtn.type = 'button';
      sgBtn.setAttribute('aria-label', 'خانة الإشارة — العملية ' + (i + 1) + '، اضغط ثم اختر من الجنب');
      sgBtn.onclick = function () {
        if (st.locked) return;
        st.active = i;
        paintSigns();
      };
      row.appendChild(inA);
      row.appendChild(sgBtn);
      row.appendChild(inB);
      row.appendChild(el('span', 'prob-eq', '='));
      row.appendChild(inR);
      box.appendChild(row);
      main.appendChild(box);
      signBtns[i] = sgBtn;
      opInputs[i] = { a: inA, b: inB, r: inR };
    });
    function paintSigns() {
      signBtns.forEach(function (btn, i) {
        btn.textContent = st.ops[i].sg || '؟';
        btn.classList.toggle('filled', !!st.ops[i].sg);
        btn.classList.toggle('active', st.active === i);
      });
    }
    paintSigns();

    /* الجملة بعرض البطاقة الكامل تحت العمليات (لا بجانب أزرار الجنب)
       حتى تبقى كاملة في سطر واحد: النص + الخانة + الوحدة */
    wrap.appendChild(el('div', 'prob-step', 'الحل بجملة:'));
    /* الجملة مكتوبة جاهزة، والتلميذ يملأ فقط خانة النتيجة داخلها */
    var sentLine = el('div', 'prob-sentence-line');
    var _ex = (b.sentence && b.sentence.example) || '';
    var _val = b.sentence ? String(b.sentence.value) : '';
    var _parts = _val && _ex.indexOf(_val) >= 0 ? _ex.split(_val) : [_ex, ''];
    sentLine.appendChild(el('span', 'prob-sentence-txt', _parts[0]));
    var sent = el('input', 'prob-sentence prob-sentence-result');
    sent.type = 'text'; sent.inputMode = 'numeric'; sent.autocomplete = 'off';
    sent.setAttribute('aria-label', 'نتيجة الحل بجملة');
    sent.value = st.sentence || '';
    sent.oninput = function () { st.sentence = sent.value; onChange(); };
    sentLine.appendChild(sent);
    sentLine.appendChild(el('span', 'prob-sentence-unit', _parts.slice(1).join(_val)));
    wrap.appendChild(sentLine);

    function barParts() {
      if (!b.bar) return [];
      var whole = numEq(st.bar[0], b.bar[0]);
      var p1 = num(st.bar[1]), p2 = num(st.bar[2]);
      var parts = (p1 === Number(b.bar[1]) && p2 === Number(b.bar[2])) ||
                  (p1 === Number(b.bar[2]) && p2 === Number(b.bar[1]));
      return [whole, parts];
    }
    function opParts(i) {
      var want = ops[i], got = st.ops[i];
      var direct = numEq(got.a, want.a) && numEq(got.b, want.b);
      var swapped = (want.op === '+' || want.op === '×') &&
                    numEq(got.a, want.b) && numEq(got.b, want.a);
      return [(direct || swapped) && got.sg === want.op, numEq(got.r, want.result)];
    }
    function sentenceOk() {
      /* الجملة جاهزة بالوحدة؛ التلميذ يملأ النتيجة فقط */
      if (!b.sentence) return true;
      return numEq(st.sentence, b.sentence.value);
    }
    function parts() {
      var out = barParts();
      ops.forEach(function (_, i) { out = out.concat(opParts(i)); });
      out.push(sentenceOk());
      return out;
    }
    return {
      el: wrap,
      credit: function () {
        var p = parts();
        return p.length ? p.filter(Boolean).length / p.length : 0;
      },
      answered: function () {
        var barOk = !b.bar || st.bar.every(function (v) { return String(v).trim() !== ''; });
        var opsOk = st.ops.every(function (o) {
          return o.sg && String(o.a).trim() && String(o.b).trim() && String(o.r).trim();
        });
        return barOk && opsOk && String(st.sentence).trim() !== '';
      },
      mark: function () {
        st.locked = true;
        if (b.bar) {
          var bp = barParts();
          barInputs[0].classList.add(bp[0] ? 'ok' : 'no');
          barInputs[1].classList.add(bp[1] ? 'ok' : 'no');
          barInputs[2].classList.add(bp[1] ? 'ok' : 'no');
        }
        ops.forEach(function (_, i) {
          var p = opParts(i);
          opInputs[i].a.classList.add(p[0] ? 'ok' : 'no');
          opInputs[i].b.classList.add(p[0] ? 'ok' : 'no');
          signBtns[i].classList.add(p[0] ? 'ok' : 'no');
          opInputs[i].r.classList.add(p[1] ? 'ok' : 'no');
        });
        sent.classList.add(sentenceOk() ? 'ok' : 'no');
        wrap.querySelectorAll('input,button').forEach(function (n) { n.disabled = true; });
      },
      fix: function () {
        var lines = ops.map(function (o) {
          return '⁦' + o.a + ' ' + o.op + ' ' + o.b + ' = ' + o.result + '⁩';
        });
        if (b.sentence && b.sentence.example) lines.push(b.sentence.example);
        return 'الحل: ' + lines.join(' · ');
      }
    };
  };

})();

/* ---- French paper copy (frp2) print, as in original HTML v124:
   print ONLY the 3 paper pages, as a clean paper sheet ---- */
window.frp2Print = function () {
  var paper = document.getElementById('frp2-paper');
  if (!paper) return;
  var host = document.getElementById('frp2-print');
  if (!host) { host = document.createElement('div'); host.id = 'frp2-print'; document.body.appendChild(host); }
  host.innerHTML = paper.innerHTML;
  document.body.dataset.print = 'frp2';
  var cleanup = function () {
    delete document.body.dataset.print;
    if (host) host.innerHTML = '';
  };
  window.addEventListener('afterprint', cleanup, { once: true });
  window.print();
  /* Android viewers may not fire afterprint: restore the app on focus */
  setTimeout(function () {
    window.addEventListener('focus', cleanup, { once: true });
  }, 800);
};
window.frp2Say = function (btn) {
  var q = btn.closest('.q');
  var txt = (q && q.dataset.say) || '';
  if (!txt && q) { var e = q.querySelector('.qtext'); txt = e ? e.textContent : ''; }
  if (txt && window.RAIDA_SPEAK) window.RAIDA_SPEAK(txt, 'fr');
};
