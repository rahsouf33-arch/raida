/* رائدة — Raida · types-lesson2: the exercise kinds that came from the six
   models, added to the lesson sheets. Same contract as every other renderer:
   { el, credit, answered, mark, fix }. Arabic only, offline. */
(function () {
  'use strict';
  var R = window.RAIDA_TYPES = window.RAIDA_TYPES || {};
  var state = {}, store = {};

  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* ---------- colour the multiples ---------- */
  R['sheet-multiples'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    if (b.q) host.appendChild(el('div', 'qt', b.q));
    var s = state[b.id] = state[b.id] || { sel: {}, locked: false };
    var grid = el('div', 'mgrid');
    var cells = [];
    b.nums.forEach(function (n) {
      var c = el('button', 'mnum', String(n));
      c.type = 'button';
      c.dataset.v = n;
      if (s.sel[n]) c.classList.add('on');
      c.onclick = function () {
        if (s.locked) return;
        s.sel[n] = !s.sel[n];
        c.classList.toggle('on', !!s.sel[n]);
        if (onChange) onChange();
      };
      cells.push(c);
      grid.appendChild(c);
    });
    host.appendChild(grid);
    function picked() { return Object.keys(s.sel).filter(function (k) { return s.sel[k]; }).map(Number); }
    function right() {
      var p = picked();
      if (p.length !== b.target.length) return false;
      return b.target.every(function (t) { return s.sel[t]; });
    }
    return {
      el: host,
      credit: function () { return right() ? 1 : 0; },
      answered: function () { return picked().length > 0; },
      mark: function (ok) {
        s.locked = true;
        host.classList.add(ok ? 'ok' : 'no');
        cells.forEach(function (c) {
          var v = +c.dataset.v, want = b.target.indexOf(v) >= 0;
          c.classList.add(want ? 'want' : 'extra');
        });
      },
      fix: function () { return right() ? '' : 'الصَّوَابُ: ' + b.target.join('، '); }
    };
  };

  /* ---------- shared helpers for the lesson kinds ---------- */
  function blank(w) {
    var i = document.createElement('input');
    i.className = 'blank'; i.type = 'text'; i.inputMode = 'numeric'; i.autocomplete = 'off';
    i.setAttribute('aria-label', 'الفراغ');
    if (w) { i.style.width = w + 'px'; i.style.minWidth = w + 'px'; }
    return i;
  }
  function numv(v) { return String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
    .replace(/[\s\u00A0]/g, ''); }
  function frac(n, d) { var w = el('span', 'fr'); w.appendChild(el('span', 'n', String(n)));
    w.appendChild(el('span', 'd', String(d))); return w; }
  function head(host, b) { if (b.q) host.appendChild(el('div', 'qt', b.q)); }

  /* ---------- complete the sequence ---------- */
  R['sheet-seq'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    head(host, b);
    st.v = st.v || [];
    var blanks = [];
    b.rows.forEach(function (row) {
      var r = el('div', 'seqrow');
      var k = 0;
      row.seq.forEach(function (v, i) {
        if (i) r.appendChild(el('span', 'sep', '·'));
        if (v === null || v === '') {
          var q = blank(58); q.dir = 'ltr';
          var idx = blanks.length;
          if (st.v[idx] != null) q.value = st.v[idx];
          q.oninput = (function (i2, q2) { return function () { st.v[i2] = q2.value; if (onChange) onChange(); }; })(idx, q);
          blanks.push({ inp: q, want: row.ans[k++] });
          r.appendChild(q);
        } else r.appendChild(el('span', 'sq', String(v)));
      });
      host.appendChild(r);
    });
    function good() { var g = 0; blanks.forEach(function (x) { if (numv(x.inp.value) === numv(x.want)) g++; }); return g; }
    return {
      el: host,
      credit: function () { return blanks.length ? good() / blanks.length : 0; },
      answered: function () { return blanks.some(function (x) { return numv(x.inp.value) !== ''; }); },
      mark: function () {
        st.locked = true;
        blanks.forEach(function (x) {
          x.inp.disabled = true;
          if (numv(x.inp.value) === numv(x.want)) x.inp.classList.add('ok');
          else { x.inp.classList.add('no'); x.inp.value = x.want; }
        });
      },
      fix: function () { return good() === blanks.length ? '' : 'الصَّوَابُ: ' + blanks.map(function (x) { return x.want; }).join(' · '); }
    };
  };

  /* ---------- the table of 4 ---------- */
  R['sheet-tab4'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    head(host, b);
    var n = b.n || 4, upto = b.upto || 10, given = b.given || [];
    st.v = st.v || [];
    var g = el('div', 't4grid');
    g.style.gridTemplateColumns = 'repeat(' + (upto + 1) + ', minmax(0,1fr))';
    g.appendChild(el('div', 'th', '×'));
    for (var c = 1; c <= upto; c++) g.appendChild(el('div', 'th', String(c)));
    g.appendChild(el('div', 'th lead', String(n)));
    var cells = [];
    for (var c2 = 1; c2 <= upto; c2++) {
      if (given.indexOf(c2) >= 0) { g.appendChild(el('div', 'cell given', String(n * c2))); continue; }
      var inp = document.createElement('input');
      inp.type = 'text'; inp.inputMode = 'numeric'; inp.maxLength = 3; inp.dir = 'ltr';
      inp.setAttribute('aria-label', n + ' × ' + c2);
      var k = cells.length;
      if (st.v[k] != null) inp.value = st.v[k];
      inp.oninput = (function (k2, q2) { return function () { st.v[k2] = q2.value; if (onChange) onChange(); }; })(k, inp);
      cells.push({ inp: inp, want: n * c2 });
      g.appendChild(inp);
    }
    host.appendChild(g);
    function good() { var x = 0; cells.forEach(function (c3) { if (numv(c3.inp.value) === numv(c3.want)) x++; }); return x; }
    return {
      el: host,
      credit: function () { return cells.length ? good() / cells.length : 0; },
      answered: function () { return cells.some(function (c3) { return numv(c3.inp.value) !== ''; }); },
      mark: function () {
        st.locked = true;
        cells.forEach(function (c3) {
          c3.inp.disabled = true;
          if (numv(c3.inp.value) === numv(c3.want)) c3.inp.classList.add('ok');
          else { c3.inp.classList.add('no'); c3.inp.value = c3.want; }
        });
      },
      fix: function () { return good() === cells.length ? '' : 'الصَّوَابُ: ' + cells.map(function (c3) { return c3.want; }).join(' · '); }
    };
  };

  /* ---------- shade the grid for a product ---------- */
  R['sheet-sqgrid'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    head(host, b);
    var rows = b.rows, cols = b.cols, a = b.a, bb = b.b;
    st.on = st.on || {};
    var grid = el('div', 'sqg');
    grid.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0,1fr))';
    var cells = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var cell = el('button', 'sqc'); cell.type = 'button';
        var key = r + ',' + c;
        cell.dataset.key = key;
        if (st.on[key]) cell.classList.add('on');
        cell.onclick = (function (cell2, key2) {
          return function () {
            if (st.locked) return;
            st.on[key2] = !st.on[key2];
            cell2.classList.toggle('on', !!st.on[key2]);
            if (onChange) onChange();
          };
        })(cell, key);
        cells.push(cell); grid.appendChild(cell);
      }
    }
    host.appendChild(grid);
    var line = el('div', 'sqask');
    line.appendChild(el('span', null, a + ' × ' + bb + ' ='));
    var pi = blank(66); pi.dir = 'ltr';
    if (st.p != null) pi.value = st.p;
    pi.oninput = function () { st.p = pi.value; if (onChange) onChange(); };
    line.appendChild(pi);
    host.appendChild(line);
    function picked() {
      return Object.keys(st.on).filter(function (k) { return st.on[k]; }).map(function (k) {
        var p = k.split(','); return [+p[0], +p[1]];
      });
    }
    function shadeOk() {
      var p = picked();
      if (p.length !== a * bb) return false;
      var r0 = 99, r1 = -1, c0 = 99, c1 = -1;
      p.forEach(function (x) { r0 = Math.min(r0, x[0]); r1 = Math.max(r1, x[0]); c0 = Math.min(c0, x[1]); c1 = Math.max(c1, x[1]); });
      var h = r1 - r0 + 1, w = c1 - c0 + 1;
      if (h * w !== p.length) return false;
      return (h === a && w === bb) || (h === bb && w === a);
    }
    function prodOk() { return numv(st.p) === numv(a * bb); }
    return {
      el: host,
      credit: function () { var s1 = shadeOk(), s2 = prodOk(); return s1 && s2 ? 1 : (s1 || s2 ? 0.5 : 0); },
      answered: function () { return picked().length > 0 || numv(st.p) !== ''; },
      mark: function () {
        st.locked = true;
        pi.disabled = true;
        if (!prodOk()) { pi.classList.add('no'); pi.value = a * bb; } else pi.classList.add('ok');
        var want = {};
        for (var r = 0; r < a; r++) for (var c = 0; c < bb; c++) want[r + ',' + c] = 1;
        cells.forEach(function (cell) {
          cell.disabled = true;
          var k = cell.dataset.key;
          if (want[k]) cell.classList.add('want');
          else if (st.on[k]) cell.classList.add('extra');
        });
      },
      fix: function () {
        if (shadeOk() && prodOk()) return '';
        return 'الصَّوَابُ: أُظَلِّلُ ' + a + ' صُفُوفٍ فِي ' + bb + ' أَعْمِدَةٍ، فَيَكُونُ الْجِدَاءُ ' + (a * bb) + '.';
      }
    };
  };


  /* ---------- match the fraction, then colour it ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function pie(k, j, size, lit) {
    var S = size || 104, r = S / 2 - 5, cx = S / 2, cy = S / 2;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + S + ' ' + S);
    svg.setAttribute('width', S); svg.setAttribute('height', S);
    svg.setAttribute('class', 'pie');
    var out = [];
    for (var i = 0; i < k; i++) {
      var a0 = -Math.PI / 2 + i * 2 * Math.PI / k, a1 = a0 + 2 * Math.PI / k;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var big = (2 * Math.PI / k) > Math.PI ? 1 : 0;
      var pt = document.createElementNS(NS, 'path');
      pt.setAttribute('d', 'M' + cx + ' ' + cy + ' L' + x0.toFixed(2) + ' ' + y0.toFixed(2) +
        ' A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z');
      pt.setAttribute('fill', i < j ? '#f3b26a' : '#fffdf6');
      pt.setAttribute('stroke', '#8a4a1f'); pt.setAttribute('stroke-width', '2');
      svg.appendChild(pt); out.push(pt);
    }
    return { svg: svg, parts: out };
  }

  R['sheet-match2c'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    head(host, b);
    st.pick = st.pick == null ? null : st.pick;
    st.col = st.col || {};
    var rowF = el('div', 'm2f');
    rowF.appendChild(frac(b.num, b.den));
    host.appendChild(rowF);
    var opts = el('div', 'm2opts');
    var cards = [];
    b.options.forEach(function (o, oi) {
      var card = el('button', 'm2opt'); card.type = 'button';
      var pz = pie(o.k, o.j, 104);
      card.appendChild(pz.svg);
      card.appendChild(el('span', 'm2lab', ['أ', 'ب', 'ج', 'د'][oi] || String(oi + 1)));
      if (st.pick === oi) card.classList.add('sel');
      card.onclick = (function (i2) {
        return function () {
          if (st.locked) return;
          st.pick = i2;
          cards.forEach(function (x, xi) { x.classList.toggle('sel', xi === i2); });
          if (onChange) onChange();
        };
      })(oi);
      cards.push(card); opts.appendChild(card);
    });
    host.appendChild(opts);
    var colBox = el('div', 'm2col');
    colBox.appendChild(el('div', 'm2lab2', 'أُلَوِّنُ الْكَسْرَ بِنَفْسِي:'));
    var mine = pie(b.den, 0, 132);
    mine.parts.forEach(function (pt, i) {
      pt.classList.add('tap');
      if (st.col[i]) pt.setAttribute('fill', '#f3b26a');
      pt.onclick = (function (i2, p2) {
        return function () {
          if (st.locked) return;
          st.col[i2] = !st.col[i2];
          p2.setAttribute('fill', st.col[i2] ? '#f3b26a' : '#fffdf6');
          if (onChange) onChange();
        };
      })(i, pt);
    });
    colBox.appendChild(mine.svg);
    host.appendChild(colBox);
    function pickOk() { return st.pick != null && b.options[st.pick] && b.options[st.pick].k === b.den && b.options[st.pick].j === b.num; }
    function colOk() {
      var n = Object.keys(st.col).filter(function (k) { return st.col[k]; }).length;
      return n === b.num;
    }
    return {
      el: host,
      credit: function () { var p1 = pickOk(), p2 = colOk(); return p1 && p2 ? 1 : (p1 || p2 ? 0.5 : 0); },
      answered: function () { return st.pick != null || Object.keys(st.col).length > 0; },
      mark: function () {
        st.locked = true;
        cards.forEach(function (card, i) {
          card.disabled = true;
          var o = b.options[i];
          if (o.k === b.den && o.j === b.num) card.classList.add('ok');
          else if (st.pick === i) card.classList.add('no');
        });
        var want = {};
        for (var i = 0; i < b.num; i++) want[i] = 1;
        mine.parts.forEach(function (pt, i) {
          if (want[i]) pt.setAttribute('fill', '#f3b26a');
          else if (st.col[i]) { pt.setAttribute('fill', '#fffdf6'); pt.classList.add('extra'); }
        });
      },
      fix: function () {
        if (pickOk() && colOk()) return '';
        return 'الصَّوَابُ: الْقُرْصُ الْمَقْسُومُ إِلَى ' + b.den + ' أَجْزَاءٍ، وَأُلَوِّنُ مِنْهُ ' + b.num + '.';
      }
    };
  };

  /* ---------- right angles along the turtle path ---------- */
  R['sheet-rangles'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    head(host, b);
    var turns = b.turns, lens = b.lens;
    var x = 0, y = 0, h = 0, pts = [[0, 0]];
    for (var i = 0; i <= turns.length; i++) {
      if (i) h += turns[i - 1] * Math.PI / 180;
      x += lens[i] * Math.cos(h); y += lens[i] * Math.sin(h);
      pts.push([x, y]);
    }
    var minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    pts.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); });
    var pad = 26, W = 300, sc = Math.min((W - 2 * pad) / Math.max(1, maxx - minx), 150 / Math.max(1, maxy - miny));
    var H = Math.round((maxy - miny) * sc + 2 * pad);
    var px = pts.map(function (p) { return [pad + (p[0] - minx) * sc, pad + (p[1] - miny) * sc]; });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('class', 'rpath');
    var pl = document.createElementNS(NS, 'polyline');
    pl.setAttribute('points', px.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '));
    pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', '#8a4a1f');
    pl.setAttribute('stroke-width', '3.4'); pl.setAttribute('stroke-linecap', 'round');
    pl.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(pl);
    var start = document.createElementNS(NS, 'circle');
    start.setAttribute('cx', px[0][0]); start.setAttribute('cy', px[0][1]); start.setAttribute('r', '6');
    start.setAttribute('fill', '#1f6b3d');
    svg.appendChild(start);
    st.on = st.on || {};
    var right = [];
    turns.forEach(function (t, i) { if (Math.abs(Math.abs(t) - 90) < 0.01) right.push(i + 1); });
    var taps = [];
    for (var v = 1; v < px.length - 1; v++) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'rtap' + (st.on[v] ? ' on' : ''));
      var hit = document.createElementNS(NS, 'circle');
      hit.setAttribute('cx', px[v][0]); hit.setAttribute('cy', px[v][1]); hit.setAttribute('r', '13');
      hit.setAttribute('fill', st.on[v] ? '#f3b26a' : 'rgba(255,253,246,0.85)');
      hit.setAttribute('stroke', '#c2410c'); hit.setAttribute('stroke-width', '2.4');
      g.appendChild(hit);
      g.onclick = (function (v2, hit2) {
        return function () {
          if (st.locked) return;
          st.on[v2] = !st.on[v2];
          hit2.setAttribute('fill', st.on[v2] ? '#f3b26a' : 'rgba(255,253,246,0.85)');
          if (onChange) onChange();
        };
      })(v, hit);
      taps.push({ v: v, node: g, hit: hit });
      svg.appendChild(g);
    }
    var pic = el('div', 'fig-pic'); pic.appendChild(svg); host.appendChild(pic);
    function picked() { return Object.keys(st.on).filter(function (k) { return st.on[k]; }).map(Number); }
    function wrong() { return picked().filter(function (v) { return right.indexOf(v) < 0; }).length; }
    function got() { return picked().filter(function (v) { return right.indexOf(v) >= 0; }).length; }
    return {
      el: host,
      credit: function () { return (right.length && !wrong()) ? got() / right.length : 0; },
      answered: function () { return picked().length > 0; },
      mark: function () {
        st.locked = true;
        taps.forEach(function (t) {
          var want = right.indexOf(t.v) >= 0;
          if (want) t.hit.setAttribute('stroke', '#1f6b3d'), t.hit.setAttribute('stroke-width', '3.2');
          else if (st.on[t.v]) t.hit.setAttribute('stroke', '#c0392b'), t.hit.setAttribute('stroke-width', '3.2');
        });
      },
      fix: function () { return got() === right.length && !wrong() ? '' : 'الصَّوَابُ: عَدَدُ الزَّوَايَا الْقَائِمَةِ ' + right.length + '.'; }
    };
  };

  /* ---------- the set of collinear points ---------- */
  R['sheet-lines'] = function (b, st, onChange) {
    var host = el('div', 'sh');
    head(host, b);
    var W = 300, H = 210, pad = 24;
    var minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    b.pts.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); });
    var sc = Math.min((W - 2 * pad) / Math.max(1, maxx - minx), (H - 2 * pad) / Math.max(1, maxy - miny));
    var px = b.pts.map(function (p) { return [pad + (p[0] - minx) * sc, pad + (p[1] - miny) * sc]; });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('class', 'lpts');
    st.on = st.on || {};
    var dots = [];
    px.forEach(function (p, i) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'lpt' + (st.on[i] ? ' on' : ''));
      var hit = document.createElementNS(NS, 'circle');
      hit.setAttribute('cx', p[0]); hit.setAttribute('cy', p[1]); hit.setAttribute('r', '17');
      hit.setAttribute('fill', st.on[i] ? 'rgba(243,178,106,0.55)' : 'transparent');
      g.appendChild(hit);
      var dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]); dot.setAttribute('r', '4.6');
      dot.setAttribute('fill', '#8a4a1f');
      g.appendChild(dot);
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', p[0] + 9); tx.setAttribute('y', p[1] - 9);
      tx.setAttribute('font-size', '15'); tx.setAttribute('font-weight', 'bold');
      tx.setAttribute('fill', '#c2410c');
      tx.textContent = String(i + 1);
      g.appendChild(tx);
      g.onclick = (function (i2, hit2) {
        return function () {
          if (st.locked) return;
          st.on[i2] = !st.on[i2];
          hit2.setAttribute('fill', st.on[i2] ? 'rgba(243,178,106,0.55)' : 'transparent');
          if (onChange) onChange();
        };
      })(i, hit);
      dots.push({ i: i, hit: hit });
      svg.appendChild(g);
    });
    var pic = el('div', 'fig-pic'); pic.appendChild(svg); host.appendChild(pic);
    var want = b.target;
    function picked() { return Object.keys(st.on).filter(function (k) { return st.on[k]; }).map(Number); }
    function wrong() { return picked().filter(function (v) { return want.indexOf(v) < 0; }).length; }
    function got() { return picked().filter(function (v) { return want.indexOf(v) >= 0; }).length; }
    return {
      el: host,
      credit: function () { return (want.length && !wrong()) ? got() / want.length : 0; },
      answered: function () { return picked().length > 0; },
      mark: function () {
        st.locked = true;
        var p0 = px[want[0]], p1 = px[want[want.length - 1]];
        var ln = document.createElementNS(NS, 'line');
        var dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
        ln.setAttribute('x1', p0[0] - dx / L * 14); ln.setAttribute('y1', p0[1] - dy / L * 14);
        ln.setAttribute('x2', p1[0] + dx / L * 14); ln.setAttribute('y2', p1[1] + dy / L * 14);
        ln.setAttribute('stroke', '#1f6b3d'); ln.setAttribute('stroke-width', '2.2');
        ln.setAttribute('stroke-dasharray', '7 6');
        svg.insertBefore(ln, svg.firstChild);
        dots.forEach(function (d) {
          var ok = want.indexOf(d.i) >= 0;
          if (ok) d.hit.setAttribute('fill', 'rgba(31,107,61,0.22)');
          else if (st.on[d.i]) d.hit.setAttribute('fill', 'rgba(192,57,43,0.22)');
        });
      },
      fix: function () { return got() === want.length && !wrong() ? '' : 'الصَّوَابُ: النَّقَطُ ' + want.map(function (i) { return i + 1; }).join(' · '); }
    };
  };

})();
