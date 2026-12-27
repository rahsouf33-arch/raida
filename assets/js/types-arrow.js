/* رائدة — type « arrowimg » : image avec des numéros + liste de mots,
   l'élève trace une flèche du numéro vers le mot (aucune option sous le numéro). */
(function () {
  var R = window.RAIDA_TYPES;
  var NS = 'http://www.w3.org/2000/svg';

  function mk(tag, css, txt) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (txt != null) n.textContent = txt;
    return n;
  }

  R.arrowimg = function (b, st, onChange) {
    var wrap = mk('div', 'direction:ltr;text-align:left');
    st.links = st.links || {};
    var items = (b.items || []).slice();
    if (b.img) {
      var im = mk('img', 'width:100%;display:block;border-radius:12px;margin-bottom:10px;background:#fff');
      im.src = b.img; im.alt = '';
      wrap.appendChild(im);
    }
    var box = mk('div', 'position:relative;direction:ltr');
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'arw-svg');
    svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible';
    var colN = mk('div', 'display:flex;flex-direction:row;justify-content:space-between;gap:8px;margin:0 0 34px');
    var colW = mk('div', 'display:flex;flex-direction:column;gap:8px');
    var nbtns = [], wbtns = [], picked = null;
    var base = 'flex:0 0 auto;width:46px;padding:8px 0;border-radius:10px;border:1.6px solid #cfd8e3;background:#fff;font-weight:800;font-size:19px;text-align:center;cursor:pointer;direction:ltr';
    var wbase = 'padding:10px 12px 10px 26px;border-radius:10px;border:1.6px solid #cfd8e3;background:#fff;font-size:17px;text-align:left;cursor:pointer;direction:ltr';

    items.forEach(function (it, i) {
      var t = mk('button', base, String(it.n != null ? it.n : i + 1));
      t.type = 'button';
      t.onclick = function () {
        if (st.locked) return;
        picked = (picked === i) ? null : i;
        paint(); onChange();
      };
      nbtns.push(t); colN.appendChild(t);
    });

    var order = R.shuffledNotSorted(items.length, (b.id || 'arrowimg') + ':w');
    order.forEach(function (idx) {
      var w = items[idx].answer;
      var t = mk('button', wbase, w);
      t.type = 'button';
      t.dataset.w = w;
      t.onclick = function () {
        if (st.locked || picked == null) return;
        var used = Object.keys(st.links).filter(function (k) { return st.links[k] === w; })[0];
        if (used != null) delete st.links[used];
        st.links[picked] = w;
        picked = null;
        paint(); onChange();
      };
      wbtns.push(t); colW.appendChild(t);
    });

    var defs = document.createElementNS(NS, 'defs');
    defs.innerHTML = '<marker id="arwHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#b4562b"/></marker>' +
                     '<marker id="arwHeadOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2e9e57"/></marker>' +
                     '<marker id="arwHeadNo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#d1495b"/></marker>';
    svg.appendChild(defs);
    box.appendChild(svg); box.appendChild(colN); box.appendChild(colW);
    wrap.appendChild(box);

    function paint() {
      nbtns.forEach(function (t, i) {
        t.style.background = (picked === i) ? '#e7ecf7' : '#fff';
        t.style.borderColor = (picked === i) ? '#0f2a5c' : '#cfd8e3';
      });
      var usedWords = Object.keys(st.links).map(function (k) { return st.links[k]; });
      wbtns.forEach(function (t) {
        var on = usedWords.indexOf(t.dataset.w) >= 0;
        t.style.background = on ? '#eef4f7' : '#fff';
        t.style.borderColor = on ? '#2e6b52' : '#cfd8e3';
      });
      draw();
    }

    function draw() {
      while (svg.lastChild && svg.lastChild.tagName !== 'defs') svg.removeChild(svg.lastChild);
      var boxR = box.getBoundingClientRect();
      if (!boxR.width) return;
      svg.setAttribute('viewBox', '0 0 ' + boxR.width + ' ' + boxR.height);
      Object.keys(st.links).forEach(function (k) {
        var i = +k, nb = nbtns[i];
        if (!nb) return;
        var wb = wbtns.filter(function (t) { return t.dataset.w === st.links[k]; })[0];
        if (!wb) return;
        var a = nb.getBoundingClientRect(), c = wb.getBoundingClientRect();
        var x1 = a.left - boxR.left + a.width / 2, y1 = a.bottom - boxR.top;
        var x2 = c.left - boxR.left + 8, y2 = c.top - boxR.top + c.height / 2;
        var ln = document.createElementNS(NS, 'line');
        ln.setAttribute('x1', x1); ln.setAttribute('y1', y1);
        ln.setAttribute('x2', x2); ln.setAttribute('y2', y2);
        var okPair = st.locked ? (st.links[k] === items[i].answer) : null;
        ln.setAttribute('stroke', st.locked ? (okPair ? '#2e9e57' : '#d1495b') : '#b4562b');
        ln.setAttribute('stroke-width', '3');
        ln.setAttribute('stroke-linecap', 'round');
        ln.setAttribute('marker-end', st.locked ? (okPair ? 'url(#arwHeadOk)' : 'url(#arwHeadNo)') : 'url(#arwHead)');
        svg.appendChild(ln);
        if (st.locked || true) {
          var dot = document.createElementNS(NS, 'circle');
          dot.setAttribute('cx', x2); dot.setAttribute('cy', y2); dot.setAttribute('r', '3.5');
          dot.setAttribute('fill', st.locked ? (okPair ? '#2e9e57' : '#d1495b') : '#b4562b');
          svg.appendChild(dot);
        }
      });
    }

    setTimeout(draw, 30);
    window.addEventListener('resize', draw);
    paint();

    return {
      el: wrap,
      credit: function () {
        var good = 0;
        items.forEach(function (it, i) { if (st.links[i] === it.answer) good++; });
        return items.length ? good / items.length : 0;
      },
      answered: function () { return Object.keys(st.links).length > 0; },
      mark: function () {
        nbtns.forEach(function (t) { t.disabled = true; });
        wbtns.forEach(function (t) { t.disabled = true; });
        draw();
      },
      fix: function () {
        return items.map(function (it) { return it.n + ' → ' + it.answer; }).join(' · ');
      }
    };
  };
})();
