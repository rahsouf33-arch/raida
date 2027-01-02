/* رائدة — Raida · block renderers: order, cloze, net, dictation, reading blocks,
   colouring, zones and the maths visuals.                                  */
(function () {
  'use strict';
  var R = window.RAIDA_TYPES;
  function FR() { return window.RAIDA_LANG === 'fr'; }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  var shuffle = R.shuffle, norm = R.norm, normLatin = R.normLatin;

  /* ---------------- order ---------------- */
  R.order = function (b, st, onChange) {
    var wrap = el('div');
    var items = b.items;
    var imgs = b.images || [];
    var hasPics = imgs.some(function (x) { return !!x; });
    if (hasPics) wrap.className = 'ord-pics';
    function content(i) {
      if (imgs[i]) {
        /* صورة ملونة والاسم مكتوب تحتها (طلب سفيان: «نديرو صورة أضع
           الصابون ونديرو تحتها الاسم») — التلميذ يضغط الصورة بالترتيب */
        var fig = el('span', 'ord-fig');
        var im = el('img');
        im.src = imgs[i];
        im.alt = items[i] || '';
        fig.appendChild(im);
        if (items[i]) fig.appendChild(el('span', 'ord-cap', items[i]));
        return fig;
      }
      return document.createTextNode(items[i] == null ? '' : items[i]);
    }
    /* numérotation : on garde l'ordre demandé mais on remplace les menus
       déroulants par des étiquettes à toucher (aucun chiffre à écrire)     */
    if (b.mode === 'num' && !(b.alts && b.alts.length)) {
      st.slots = st.slots || [];
      var nbank = el('div', 'bank'), nslots = el('div', 'ord-slots'), ntiles = [];
      function freeTile(idx) {
        ntiles.forEach(function (c) { if (+c.dataset.idx === idx) c.classList.remove('used'); });
      }
      R.shuffledNotSorted(items.length, b.id || 'order').forEach(function (idx) {
        var c = el('button', 'chip');
        c.type = 'button';
        c.dataset.idx = idx;
        c.appendChild(content(idx));
        c.onclick = function () {
          if (st.locked || c.classList.contains('used')) return;
          if (st.slots.length >= items.length) return;
          st.slots.push(idx);
          c.classList.add('used');
          paintN();
          onChange();
        };
        ntiles.push(c);
        nbank.appendChild(c);
      });
      function paintN() {
        nslots.innerHTML = '';
        items.forEach(function (_, i) {
          var has = st.slots[i] != null;
          var sl = el('button', 'slot' + (has ? ' f' : ''));
          sl.type = 'button';
          if (has) sl.appendChild(content(st.slots[i]));
          else sl.appendChild(document.createTextNode(String(i + 1)));
          sl.onclick = function () {
            if (st.locked) return;
            if (st.slots[i] != null) { freeTile(st.slots[i]); st.slots.splice(i, 1); }
            paintN();
            onChange();
          };
          nslots.appendChild(sl);
        });
      }
      paintN();
      wrap.appendChild(nbank);
      wrap.appendChild(nslots);
      return {
        el: wrap,
        credit: function () {
          var good = 0;
          items.forEach(function (_, i) { if (st.slots[i] === i) good++; });
          return items.length ? good / items.length : 0;
        },
        answered: function () { return st.slots.length > 0; },
        mark: function () {
          Array.prototype.forEach.call(nslots.children, function (sl, i) {
            sl.classList.add(st.slots[i] === i ? 'ok' : 'no');
          });
        },
        fix: function () {
          return (FR() ? 'Ordre : ' : 'الترتيب: ') + items.map(function (t, i) { return (i + 1) + '. ' + (t || (FR() ? 'image' : 'صورة')); }).join(' ');
        }
      };
    }
    /* slot mode: build the sentence / the series by tapping the tiles */
    st.slots = st.slots || [];
    var bank = el('div', 'bank'), slotRow = el('div', 'ord-slots');
    var bankBtns = [];
    function freeIdx(idx) {
      bankBtns.forEach(function (c) { if (+c.dataset.idx === idx) c.classList.remove('used'); });
    }
    R.shuffledNotSorted(items.length, b.id || 'order').forEach(function (idx) {
      var c = el('button', 'chip');
      c.type = 'button';
      c.dataset.idx = idx;
      c.appendChild(content(idx));
      c.onclick = function () {
        if (st.locked || c.classList.contains('used')) return;
        st.slots.push(idx);
        c.classList.add('used');
        paintSlots();
        onChange();
      };
      bankBtns.push(c);
      bank.appendChild(c);
    });
    function paintSlots() {
      slotRow.innerHTML = '';
      items.forEach(function (_, i) {
        var has = st.slots[i] != null;
        var s = el('button', 'slot' + (has ? ' f' : ''));
        s.type = 'button';
        if (has) s.appendChild(content(st.slots[i]));
        else s.appendChild(document.createTextNode('…'));
        s.onclick = function () {
          if (st.locked) return;
          if (st.slots[i] != null) { freeIdx(st.slots[i]); st.slots.splice(i, 1); }
          paintSlots();
          onChange();
        };
        slotRow.appendChild(s);
      });
    }
    paintSlots();
    wrap.appendChild(bank);
    wrap.appendChild(slotRow);
    function seqText(seq) {
      return seq.map(function (i) { return items[i] == null ? '' : items[i]; });
    }
    return {
      el: wrap,
      credit: function () {
        var seq = st.slots;
        if (seq.length !== items.length) return 0;
        var alts = (b.alts && b.alts.length) ? b.alts : [items];
        var got = seqText(seq);
        for (var i = 0; i < alts.length; i++) {
          if (alts[i].length === got.length && alts[i].every(function (w, k) { return w === got[k]; })) return 1;
        }
        return 0;
      },
      answered: function () { return st.slots.length > 0; },
      mark: function () {
        var good = this.credit() === 1;
        Array.prototype.forEach.call(slotRow.children, function (s) { s.classList.add(good ? 'ok' : 'no'); });
      },
      fix: function () {
        var alts = (b.alts && b.alts.length) ? b.alts : [items];
        if (hasPics) return (FR() ? 'Ordre : ' : 'الترتيب: ') + alts[0].map(function (t, i) { return (i + 1) + '. ' + t; }).join(' ');
        return (FR() ? 'La phrase : ' : 'الجملة: ') + (alts[0].join(' '));
      }
    };
  };

  /* ---------------- cloze (word bank + picture slots) ---------------- */
  R.cloze = function (b, st, onChange) {
    var wrap = el('div');
    st.vals = st.vals || [];
    var bank = el('div', 'bank'), list = el('div');
    var bankBtns = [];
    shuffle(b.bank).forEach(function (w) {
      var c = el('button', 'chip', w);
      c.type = 'button';
      c.dataset.value = w;
      c.onclick = function () {
        if (st.locked) return;
        st.pickWord = w;
        bankBtns.forEach(function (x) { x.classList.toggle('sel', x === c); });
      };
      bankBtns.push(c);
      bank.appendChild(c);
    });
    var slots = [];
    function repaint() {
      list.innerHTML = '';
      slots = [];
      b.items.forEach(function (it, i) {
        var row = el('div', 'cloze-item');
        row.dir = b.dir || 'rtl';
        if (it.img) {
          var im = el('img');
          im.src = it.img;
          im.alt = '';
          row.appendChild(im);
        }
        if (it.svg) {
          var ar = el('div', 'q-art q-art-sm');
          ar.innerHTML = it.svg;
          row.appendChild(ar);
        }
        var sen = el('div', 'sen oneline');
        sen.dir = b.dir || 'ltr';
        sen.appendChild(el('span', null, it.before || ''));
        var slot = el('button', 'slot' + (st.vals[i] ? ' f' : ''), st.vals[i] || '');
        slot.type = 'button';
        /* francais : la case fait la largeur de la reponse (2-3 lettres), pas plus */
        if (FR()) {
          var _ans = String(it.answer == null ? '' : it.answer);
          slot.style.minWidth = (Math.max(2.2, Math.min(6.5, 0.62 * _ans.length + 1.6))) + 'em';
        }
        slot.onclick = function () {
          if (st.locked) return;
          if (st.pickWord) { st.vals[i] = st.pickWord; st.pickWord = null; bankBtns.forEach(function (x) { x.classList.remove('sel'); }); }
          else st.vals[i] = '';
          repaint();
          onChange();
        };
        sen.appendChild(slot);
        if (it.after) sen.appendChild(el('span', null, it.after));
        row.appendChild(sen);
        slots.push(slot);
        list.appendChild(row);
      });
    }
    repaint();
    wrap.appendChild(bank);
    wrap.appendChild(list);
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        b.items.forEach(function (it, i) { if (st.vals[i] === it.answer) good++; });
        return good / b.items.length;
      },
      answered: function () { return st.vals.filter(Boolean).length > 0; },
      mark: function () {
        Array.prototype.forEach.call(list.querySelectorAll('.slot'), function (s, i) {
          s.classList.add(st.vals[i] === b.items[i].answer ? 'ok' : 'no');
        });
      },
      fix: function () { return (FR() ? 'Réponses : ' : 'الأجوبة: ') + b.items.map(function (it) { return it.answer; }).join(' · '); }
    };
  };

  /* ---------------- net (word web: 4 valid words around a centre) -------- */
  R.net = function (b, st, onChange) {
    var wrap = el('div');
    st.vals = st.vals || [];
    var bank = el('div', 'bank'), bankBtns = [];
    shuffle(b.bank).forEach(function (w) {
      var c = el('button', 'chip', w);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        st.pickWord = w;
        bankBtns.forEach(function (x) { x.classList.toggle('sel', x === c); });
      };
      bankBtns.push(c);
      bank.appendChild(c);
    });
    var grid = el('div');
    var slots = [];
    function slot(i) {
      var s = el('button', 'slot' + (st.vals[i] ? ' f' : ''), st.vals[i] || '…');
      s.type = 'button';
      s.onclick = function () {
        if (st.locked) return;
        if (st.pickWord) { st.vals[i] = st.pickWord; st.pickWord = null; bankBtns.forEach(function (x) { x.classList.remove('sel'); }); }
        else st.vals[i] = '';
        repaint();
        onChange();
      };
      slots.push(s);
      return s;
    }
    function repaint() {
      slots = [];
      grid.innerHTML = '';
      var row1 = el('div', 'row');
      row1.appendChild(slot(0)); row1.appendChild(slot(1));
      var mid = el('div', 'center', b.center || '');
      mid.style.fontWeight = '900'; mid.style.fontSize = '1.2rem'; mid.style.margin = '8px 0';
      var row2 = el('div', 'row');
      row2.appendChild(slot(2)); row2.appendChild(slot(3));
      grid.appendChild(row1); grid.appendChild(mid); grid.appendChild(row2);
    }
    repaint();
    wrap.appendChild(bank);
    wrap.appendChild(grid);
    var total = 4;
    return {
      el: wrap,
      credit: function () {
        var seen = {}, good = 0;
        st.vals.forEach(function (v) {
          if (v && b.valid.indexOf(v) >= 0 && !seen[v]) { seen[v] = 1; good++; }
        });
        return good / total;
      },
      answered: function () { return st.vals.filter(Boolean).length > 0; },
      mark: function () {
        Array.prototype.forEach.call(grid.querySelectorAll('.slot'), function (s, i) {
          var v = st.vals[i];
          var ok = v && b.valid.indexOf(v) >= 0;
          s.classList.add(ok ? 'ok' : 'no');
        });
      },
      fix: function () { return 'كلمات مناسبة: ' + b.valid.join(' · '); }
    };
  };

  /* ---------------- dictation ---------------- */
  function hexA(hex, a) {
    var h = String(hex || '#000').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  R.dictation = function (b, st, onChange) {
    var wrap = el('div');
    var say = el('button', 'q-say', FR() ? '🔊 Écouter' : '🔊 أستمع');
    say.type = 'button';
    say.onclick = function () { window.RAIDA_SPEAK(b.text, b.lang || 'ar'); };
    wrap.appendChild(say);
    var areas = [], inputs = [];
    var reveal = el('button', 'ghost parent-toggle', FR() ? '👨‍👩‍👦 Pour le parent : lis les mots' : '👨‍👩‍👦 للوالد: اقرأ الكلمات');
    reveal.type = 'button';
    var plist = el('div', 'parent-list muted');
    plist.style.display = 'none';
    reveal.onclick = function () {
      plist.style.display = plist.style.display === 'none' ? 'block' : 'none';
    };
    plist.textContent = b.words ? b.words.join(' · ') : (b.text || '');
    wrap.appendChild(reveal);
    wrap.appendChild(plist);
    if (b.words) {
      st.vals = st.vals || [];
      b.words.forEach(function (w, i) {
        var row = el('div', 'sel-row');
        var sp = el('button', 'q-say', '🔊');
        sp.type = 'button';
        sp.onclick = function () { window.RAIDA_SPEAK(w, b.lang || 'ar'); };
        row.appendChild(sp);
        row.appendChild(el('span', null, (i + 1) + '-'));
        var inp = el('input', 'free-text');
        inp.type = 'text';
        inp.dir = b.dir || 'rtl';
        inp.value = st.vals[i] || '';
        inp.oninput = function () { st.vals[i] = inp.value; onChange(); };
        inputs.push(inp);
        row.appendChild(inp);
        wrap.appendChild(row);
      });
      return {
        el: wrap,
        credit: function () {
          var good = 0;
          b.words.forEach(function (w, i) { if (norm(st.vals[i]) === norm(w) || normLatin(st.vals[i]) === normLatin(w)) good++; });
          return good / b.words.length;
        },
        answered: function () { return st.vals.some(function (v) { return v && v.trim(); }); },
        mark: function () {
          inputs.forEach(function (inp, i) {
            inp.disabled = true;
            var ok = norm(st.vals[i]) === norm(b.words[i]) || normLatin(st.vals[i]) === normLatin(b.words[i]);
            inp.classList.add(ok ? 'ok' : 'no');
            if (!ok) inp.value = b.words[i];
          });
        },
        fix: function () { return (FR() ? 'Dictée : ' : 'الإملاء: ') + b.words.join(' · '); }
      };
    }
    var ta = el('textarea', 'free-text');
    ta.dir = b.dir || 'rtl';
    ta.placeholder = b.placeholder || (FR() ? 'Écris ici…' : 'أكتب هنا…');
    ta.value = st.text || '';
    ta.oninput = function () { st.text = ta.value; onChange(); };
    wrap.appendChild(ta);
    function ratio() {
      var a = norm(st.text || '').split(' ').filter(Boolean);
      var w = norm(b.text || '').split(' ').filter(Boolean);
      var m = 0;
      w.forEach(function (x, i) { if (a[i] === x) m++; });
      return w.length ? m / w.length : 0;
    }
    return {
      el: wrap,
      credit: ratio,
      answered: function () { return !!(st.text && st.text.trim()); },
      mark: function () { ta.disabled = true; ta.classList.add(ratio() > 0.99 ? 'ok' : 'no'); },
      fix: function () { return 'النص: ' + b.text; }
    };
  };


  /* ---------------- liste numerotee a lire (Item 2, textes a choix) ------ */
  R.list = function (b) {
    var box = el('div', 'sents');
    box.dir = b.dir || 'rtl';
    (b.items || []).forEach(function (t, i) {
      var row = el('div', 'sent-row');
      row.appendChild(el('span', 'sent-n', String(i + 1) + '.'));
      row.appendChild(el('span', 'sent-t', t));
      box.appendChild(row);
    });
    return { el: box, credit: function () { return 0; }, answered: function () { return true; },
             mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------------- reading / media blocks (not scored) ---------------- */
  R.text = function (b) {
    var box = el('div', 'passage');
    if (b.cls) box.classList.add(b.cls);
    if (b.img) { var im = el('img'); im.src = b.img; im.alt = b.imgAlt || ''; box.appendChild(im); }
    if (b.title) box.appendChild(el('h3', null, b.title));
    var p = el('p');
    p.dir = b.dir || 'rtl';
    p.textContent = b.body || '';
    box.appendChild(p);
    if (b.say) {
      var btn = el('button', 'q-say', FR() ? '🔊 Lis-moi le texte' : '🔊 اقرأ لي النص');
      btn.type = 'button';
      btn.style.marginTop = '10px';
      btn.onclick = function () { window.RAIDA_SPEAK(b.say, b.lang || 'ar'); };
      box.appendChild(btn);
    }
    return { el: box, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };
  R.say = function (b) {
    var box = el('div', 'passage');
    var p = el('p');
    p.dir = b.dir || 'rtl';
    p.textContent = b.prompt || '';
    box.appendChild(p);
    var btn = el('button', 'q-say', FR() ? '🔊 Écoute' : '🔊 استمع');
    btn.type = 'button';
    btn.style.marginTop = '10px';
    btn.onclick = function () { window.RAIDA_SPEAK(b.text, b.lang || 'ar'); };
    box.appendChild(btn);
    if (b.text) {
      var tx = el('p', 'passage-text');
      tx.dir = b.dir || 'rtl';
      tx.textContent = b.text;
      box.appendChild(tx);
    }
    return { el: box, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };
  /* oral reading: instruction + listen/replay, NO writing box, not
     auto-scored (notée par la maîtresse, as in the original HTML) */
  R.oral = function (b) {
    var box = el('div', 'passage oral-block');
    box.dir = b.dir || 'ltr';
    box.appendChild(el('p', 'oral-prompt', b.prompt || ''));
    if (b.note) box.appendChild(el('p', 'oral-note', b.note));
    if (b.say) {
      var btn = el('button', 'q-say', FR() ? '🔊 Écouter le texte' : '🔊 استمع إلى النص');
      btn.type = 'button';
      btn.style.marginTop = '10px';
      btn.onclick = function () { window.RAIDA_SPEAK(b.say, b.lang || 'fr'); };
      box.appendChild(btn);
    }
    return { el: box, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };
  R.img = function (b) {
    var box = el('div', 'center');
    var im = el('img', 'q-img' + (b.wide ? ' q-img-full' : '') + (b.cls ? ' ' + b.cls : ''));
    im.src = b.src;
    im.alt = b.alt || '';
    box.appendChild(im);
    return { el: box, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };
  R.page = function (b) {
    var box = el('div', 'center muted', '— ' + (b.label || '') + ' —');
    box.style.margin = '18px 0';
    box.style.fontWeight = '800';
    return { el: box, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------------- tapart : repondre en touchant la bonne image ---------- */
  R.tapart = function (b, st, onChange) {
    var wrap = el('div', 'tapart');
    var pics = b.pics || [], labels = b.labels || [];
    var boxes = [];
    pics.forEach(function (s, i) {
      var btn = el('button', 'tpic');
      btn.type = 'button';
      var box = el('div', 'tpic-art');
      box.innerHTML = s;
      btn.appendChild(box);
      var badge = el('span', 'tbadge');
      btn.appendChild(badge);
      btn.onclick = function () {
        if (st.locked) return;
        st.value = (st.value === i) ? null : i;
        paint();
        onChange();
      };
      boxes.push({ btn: btn, badge: badge });
      wrap.appendChild(btn);
    });
    function paint() {
      boxes.forEach(function (o, i) {
        var sel = st.value === i;
        o.btn.classList.toggle('sel', sel);
        o.badge.className = 'tbadge' + (sel ? ' on' : '');
        o.badge.textContent = sel ? '\u00d7' : '';
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () { return st.value === b.answer ? 1 : 0; },
      answered: function () { return st.value != null; },
      mark: function () {
        boxes.forEach(function (o, i) {
          o.btn.disabled = true;
          o.btn.classList.remove('sel');
          if (i === b.answer) {
            o.badge.className = 'tbadge ok'; o.badge.textContent = '\u2713';
            o.btn.classList.add('ok');
          } else if (st.value === i) {
            o.badge.className = 'tbadge no'; o.badge.textContent = '\u2717';
            o.btn.classList.add('no');
          } else {
            o.badge.className = 'tbadge'; o.badge.textContent = '';
          }
        });
      },
      fix: function () {
        return st.value === b.answer ? '' : (FR() ? 'La bonne image : ' : 'الصورة الصحيحة: ') + (labels[b.answer] || '');
      }
    };
  };

  /* illustrations dessinees en SVG inline (aucun fichier, hors ligne) */
  R.art = function (b) {
    var box = el('div', 'q-art' + (b.small ? ' q-art-sm' : ''));
    box.dir = b.dir || 'rtl';
    box.innerHTML = b.svg || '';
    if (Array.isArray(b.words) && b.words.length) {
      box.classList.add('tap');
      var kids = [].slice.call(box.children);
      kids.forEach(function (node, i) {
        var w = b.words[i];
        if (!w || !node.tagName || node.tagName.toLowerCase() !== 'svg') return;
        node.setAttribute('role', 'button');
        node.setAttribute('tabindex', '0');
        node.style.cursor = 'pointer';
        node.onclick = function () {
          kids.forEach(function (x) { x.classList.toggle('on', x === node); });
          if (window.RAIDA_SPEAK) window.RAIDA_SPEAK(w, 'ar');
        };
      });
    }
    return { el: box, credit: function () { return 0; }, answered: function () { return true; },
             mark: function () { }, fix: function () { return ''; } };
  };
  R.note = function (b) {
    var box = el('div', b.big ? 'note-big' : 'muted');
    box.dir = b.dir || 'rtl';
    if (b.big) {
      box.style.fontSize = '1.18rem';
      box.style.fontWeight = '700';
      box.style.lineHeight = '1.7';
      box.style.color = 'var(--ink)';
      box.style.background = 'var(--navy-soft)';
      box.style.border = '2px solid var(--line)';
      box.style.borderRadius = '14px';
      box.style.padding = '12px 14px';
      box.style.margin = '6px 0 10px';
    } else {
      box.style.fontSize = '.9rem';
      box.style.margin = '8px 0';
    }
    box.textContent = b.body || b.text || b.prompt || '';
    box.style.whiteSpace = 'pre-line'; if(!b.big && (b.prompt||'').length>120){box.style.fontSize='1rem';box.style.lineHeight='1.9';box.style.color='var(--ink)';}
    return { el: box, credit: function () { return 0; }, answered: function () { return true; }, mark: function () { }, fix: function () { return ''; } };
  };

  /* ---------------- colouring: the mouth ---------------- */
  var TOOTH_TYPES = ['أضراس', 'أضراس', 'أنياب', 'قواطع', 'قواطع', 'قواطع', 'قواطع', 'أنياب', 'أضراس', 'أضراس'];
  /* ---------------- articulations : numero sur le corps, nom a relier --- */
  R.joints = function (b, st, onChange) {
    var NS = 'http://www.w3.org/2000/svg';
    var wrap = el('div', 'joints');
    st.pairs = st.pairs || {};
    var names = b.names || [];
    var marks = b.marks || [];
    function svgEl(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    var box = el('div', 'joints-box');
    var fig = svgEl('svg', { viewBox: '0 0 300 360', 'class': 'joints-fig' });
    fig.appendChild(svgEl('circle', { cx: 150, cy: 62, r: 30, fill: '#f6d5b8', stroke: '#c9a07a', 'stroke-width': 3 }));
    fig.appendChild(svgEl('circle', { cx: 140, cy: 56, r: 3.5, fill: '#3b2a20' }));
    fig.appendChild(svgEl('circle', { cx: 160, cy: 56, r: 3.5, fill: '#3b2a20' }));
    fig.appendChild(svgEl('path', { d: 'M141 72 Q150 80 159 72', fill: 'none', stroke: '#3b2a20', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    fig.appendChild(svgEl('rect', { x: 118, y: 92, width: 64, height: 92, rx: 16, fill: '#2f8f9d' }));
    fig.appendChild(svgEl('rect', { x: 126, y: 176, width: 22, height: 42, rx: 8, fill: '#2b4a8b' }));
    fig.appendChild(svgEl('rect', { x: 152, y: 176, width: 22, height: 42, rx: 8, fill: '#2b4a8b' }));
    ['M124 104 L96 150 L84 196', 'M176 104 L204 150 L216 196', 'M136 216 L130 268 L126 316', 'M164 216 L170 268 L174 316'].forEach(function (d) {
      fig.appendChild(svgEl('path', { d: d, fill: 'none', stroke: '#f6d5b8', 'stroke-width': 18, 'stroke-linecap': 'round' }));
      fig.appendChild(svgEl('path', { d: d, fill: 'none', stroke: '#c9a07a', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: '.5' }));
    });
    var groups = [];
    marks.forEach(function (m) {
      var g = svgEl('g', { 'class': 'joint-hit' });
      g.appendChild(svgEl('circle', { cx: m.x, cy: m.y, r: 17, fill: '#ffffff', stroke: '#d6246e', 'stroke-width': 4 }));
      var tx = svgEl('text', { x: m.x, y: m.y + 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': '800', fill: '#d6246e' });
      tx.textContent = String(m.n);
      g.appendChild(tx);
      g.dataset.n = m.n;
      g.onclick = function () {
        if (st.locked) return;
        var picked = wrap.dataset.pick;
        if (!picked) return;
        Object.keys(st.pairs).forEach(function (k) { if (st.pairs[k] === m.n) delete st.pairs[k]; });
        st.pairs[picked] = m.n;
        wrap.dataset.pick = '';
        drawAll();
        onChange();
      };
      fig.appendChild(g);
      groups.push(g);
    });
    box.appendChild(fig);
    var col = el('div', 'joints-names');
    var nameBtns = {};
    names.forEach(function (nm) {
      var btn = el('button', 'joint-name', nm);
      btn.type = 'button';
      btn.onclick = function () {
        if (st.locked) return;
        wrap.dataset.pick = nm;
        Object.keys(nameBtns).forEach(function (k) { nameBtns[k].classList.toggle('pick', k === nm); });
      };
      nameBtns[nm] = btn;
      col.appendChild(btn);
    });
    box.appendChild(col);
    var over = svgEl('svg', { 'class': 'joints-arrows' });
    box.appendChild(over);
    function drawAll() {
      var bb = box.getBoundingClientRect();
      over.setAttribute('viewBox', '0 0 ' + Math.max(1, bb.width) + ' ' + Math.max(1, bb.height));
      while (over.firstChild) over.removeChild(over.firstChild);
      Object.keys(nameBtns).forEach(function (k) { nameBtns[k].classList.remove('linked'); });
      Object.keys(st.pairs).forEach(function (nm) {
        var btn = nameBtns[nm];
        var g = groups.filter(function (x) { return String(x.dataset.n) === String(st.pairs[nm]); })[0];
        if (!btn || !g) return;
        var r1 = btn.getBoundingClientRect(), r2 = g.getBoundingClientRect();
        var x1 = r1.left - bb.left, y1 = r1.top + r1.height / 2 - bb.top;
        var x2 = r2.left + r2.width / 2 - bb.left, y2 = r2.top + r2.height / 2 - bb.top;
        over.appendChild(svgEl('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#2b4a8b', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
        over.appendChild(svgEl('circle', { cx: x2, cy: y2, r: 4, fill: '#2b4a8b' }));
        btn.classList.add('linked');
      });
    }
    wrap.appendChild(box);
    setTimeout(drawAll, 30);
    R.onResize(wrap, drawAll);
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        Object.keys(st.pairs).forEach(function (nm) {
          if (String((b.answer || {})[nm]) === String(st.pairs[nm])) good++;
        });
        return names.length ? good / names.length : 0;
      },
      answered: function () { return Object.keys(st.pairs).length > 0; },
      mark: function () {
        st.locked = true;
        Object.keys(st.pairs).forEach(function (nm) {
          var ok = String((b.answer || {})[nm]) === String(st.pairs[nm]);
          if (nameBtns[nm]) nameBtns[nm].classList.add(ok ? 'ok' : 'no');
        });
        drawAll();
      },
      fix: function () {
        var miss = names.filter(function (nm) { return String((b.answer || {})[nm]) !== String(st.pairs[nm]); });
        return miss.length ? 'المفاصل الصحيحة: ' + miss.map(function (nm) { return nm + ' ← ' + (b.answer || {})[nm]; }).join(' · ') : '';
      }
    };
  };

  R.paint = function (b, st, onChange) {
    var wrap = el('div');
    if (b.kind === 'mouth') {
      st.pick = st.pick || [];
      var NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 320 290');
      svg.setAttribute('class', 'paint-mouth');
      svg.setAttribute('role', 'group');
      svg.setAttribute('aria-label', b.prompt || 'تلوين');
      var bg1 = document.createElementNS(NS, 'ellipse');
      bg1.setAttribute('cx', 160); bg1.setAttribute('cy', 145);
      bg1.setAttribute('rx', 92); bg1.setAttribute('ry', 62);
      bg1.setAttribute('fill', '#7d2433');
      var bg2 = document.createElementNS(NS, 'ellipse');
      bg2.setAttribute('cx', 160); bg2.setAttribute('cy', 170);
      bg2.setAttribute('rx', 55); bg2.setAttribute('ry', 30);
      bg2.setAttribute('fill', '#e8798a');
      svg.appendChild(bg1); svg.appendChild(bg2);
      var shape = {
        'قواطع': 'M-10-13H10L8 12H-8Z',
        'أنياب': 'M-9-9L0-16L9-9L6 12H-6Z',
        'أضراس': 'M-13-11Q-7-16 0-11Q7-16 13-11L12 10Q0 16-12 10Z'
      };
      var groups = [];
      [1, 0].forEach(function (up) {
        TOOTH_TYPES.forEach(function (t, n) {
          var a = (168 - n * 17.33) * Math.PI / 180;
          var x = 160 + 128 * Math.cos(a);
          var y = up ? 128 - 100 * Math.sin(a) : 162 + 100 * Math.sin(a);
          var rot = (up ? 1 : -1) * (90 - (168 - n * 17.33));
          var g = document.createElementNS(NS, 'g');
          g.setAttribute('class', 'th');
          g.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(1 ' + (up ? 1 : -1) + ')');
          var p = document.createElementNS(NS, 'path');
          p.setAttribute('d', shape[t]);
          g.appendChild(p);
          var hit = document.createElementNS(NS, 'rect');
          hit.setAttribute('x', -16); hit.setAttribute('y', -20);
          hit.setAttribute('width', 32); hit.setAttribute('height', 40);
          hit.setAttribute('fill', 'transparent');
          g.appendChild(hit);
          var k = (up ? 0 : 10) + n;
          g.dataset.k = k;
          g.dataset.type = t;
          g.onclick = function () {
            if (st.locked) return;
            var i = st.pick.indexOf(k);
            if (i >= 0) st.pick.splice(i, 1); else st.pick.push(k);
            g.classList.toggle('on', st.pick.indexOf(k) >= 0);
            onChange();
          };
          groups.push(g);
          svg.appendChild(g);
        });
      });
      wrap.appendChild(svg);
      var wants = Array.isArray(b.want) ? b.want : [b.want];
      var want = wants[0];
      function isWanted(t) { return wants.indexOf(t) >= 0; }
      return {
        el: wrap,
        credit: function () {
          var good = 0, bad = 0;
          groups.forEach(function (g) {
            var k = +g.dataset.k, isY = isWanted(g.dataset.type), picked = st.pick.indexOf(k) >= 0;
            if (picked) { if (isY) good++; else bad++; }
          });
          var total = groups.filter(function (g) { return isWanted(g.dataset.type); }).length;
          if (!total) return 0;
          return Math.max(0, good - bad) / total;
        },
        answered: function () { return st.pick.length > 0; },
        mark: function () {
          groups.forEach(function (g) {
            if (isWanted(g.dataset.type)) g.classList.add('on');
          });
        },
        fix: function () { return 'المطلوب تلوين: ' + wants.join(' و '); }
      };
    }
    if (b.kind === 'doc') {
      var dw = el('div');
      var dcolors = ['#e63946', '#f4a261', '#ffd23f', '#2a9d8f', '#4361ee'];
      var cur = dcolors[0];
      var drow = el('div', 'row');
      dcolors.forEach(function (c, i) {
        var chip = el('button', 'chip', ' ');
        chip.type = 'button';
        chip.style.background = c;
        chip.style.minWidth = '48px';
        chip.onclick = function () {
          cur = c;
          Array.prototype.forEach.call(drow.children, function (x) { x.style.outline = x === chip ? '3px solid var(--ink)' : 'none'; });
        };
        if (i === 0) chip.style.outline = '3px solid var(--ink)';
        drow.appendChild(chip);
      });
      dw.appendChild(drow);
      st.marks = st.marks || [];
      var titleEl = null;
      if (b.docTitle) {
        titleEl = el('div', 'doc-title');
        titleEl.dir = b.dir || 'rtl';
        titleEl.textContent = b.docTitle;
        titleEl.onclick = function () {
          if (st.locked) return;
          st.title = st.title === cur ? null : cur;
          paintTitle();
          onChange();
        };
        dw.appendChild(titleEl);
      }
      function paintTitle() {
        if (!titleEl) return;
        titleEl.style.background = st.title ? hexA(st.title, 0.35) : 'transparent';
        titleEl.style.boxShadow = st.title ? 'inset 0 -2px 0 ' + hexA(st.title, 0.9) : 'none';
      }
      var stage = el('div', 'doc-stage');
      if (b.img) {
        var dim2 = el('img', 'doc-img');
        dim2.src = b.img;
        dim2.alt = 'الوثيقة';
        stage.appendChild(dim2);
      }
      var layer = el('div', 'doc-layer');
      stage.appendChild(layer);
      function paintMarks() {
        layer.innerHTML = '';
        st.marks.forEach(function (m, idx) {
          var dot = el('button', 'doc-dot');
          dot.type = 'button';
          dot.style.left = m.x + '%';
          dot.style.top = m.y + '%';
          dot.style.background = hexA(m.c, 0.3);
          dot.style.borderColor = hexA(m.c, 0.95);
          dot.onclick = function (ev) {
            ev.stopPropagation();
            if (st.locked) return;
            st.marks.splice(idx, 1);
            paintMarks();
            onChange();
          };
          layer.appendChild(dot);
        });
      }
      layer.onclick = function (ev) {
        if (st.locked) return;
        var r = stage.getBoundingClientRect();
        if (!r.width) return;
        st.marks.push({ x: Math.round((ev.clientX - r.left) / r.width * 100),
                        y: Math.round((ev.clientY - r.top) / r.height * 100), c: cur });
        paintMarks();
        onChange();
      };
      paintMarks();
      paintTitle();
      dw.appendChild(stage);
      dw.appendChild(el('div', 'muted', 'اختر لونا ثم المس الصورة لوضع دائرة أو تلوين، والمس العلامة لمسحها.'));
      return { el: dw, credit: function () { return 0; },
               answered: function () { return st.marks.length > 0 || !!st.title; },
               mark: function () { }, fix: function () { return ''; } };
    }

    /* colouring on real shapes: pick a colour, tap the shape, it fills */
    var shapes = b.shapes || [];
    var wrap2 = el('div');
    var pal = el('div', 'palette');
    var colours = b.palette || ['#ffd43b', '#4dabf7', '#ff6b6b', '#51cf66'];
    var cur = colours[0];
    colours.forEach(function (c, i) {
      var sw = el('button', 'swatch');
      sw.type = 'button';
      sw.style.background = c;
      sw.setAttribute('aria-label', 'لون ' + (i + 1));
      if (i === 0) sw.classList.add('on');
      sw.onclick = function () {
        cur = c;
        Array.prototype.forEach.call(pal.children, function (x) { x.classList.toggle('on', x === sw); });
      };
      pal.appendChild(sw);
    });
    wrap2.appendChild(pal);
    /* mode « colorier et nommer » : les etiquettes des dessins sont cachees
       (ce sont les reponses) et chaque dessin recoit une case a remplir */
    var nameMap = b.names || null;
    var nameBank = b.nameBank || (nameMap ? Object.keys(nameMap).map(function (k) { return nameMap[k]; }) : []);
    st.names = st.names || {};
    st.selName = null;
    var nameChips = [], slots = [];
    var nameRow = null;
    if (b.legend) {
      var lg = el('div', 'paint-legend', b.legend);
      lg.style.cssText = 'text-align:center;font-size:.85rem;font-weight:700;color:var(--muted);white-space:nowrap;margin:2px 0 6px;direction:rtl';
      wrap2.appendChild(lg);
    }
    if (nameMap) {
      nameRow = el('div', 'row');
      nameRow.style.flexWrap = 'wrap';
      nameRow.style.justifyContent = 'center';
      nameRow.style.margin = '2px 0 8px';
      nameBank.forEach(function (nm) {
        var c = el('button', 'chip', nm);
        c.type = 'button';
        c.onclick = function () {
          if (st.locked) return;
          st.selName = st.selName === nm ? null : nm;
          paintNames();
          onChange();
        };
        nameChips.push(c);
        nameRow.appendChild(c);
      });
      wrap2.appendChild(nameRow);
    }
    function paintNames() {
      if (!nameMap) return;
      var used = {};
      Object.keys(st.names).forEach(function (k) { used[st.names[k]] = 1; });
      nameChips.forEach(function (c, i) {
        var nm = nameBank[i];
        c.classList.toggle('sel', st.selName === nm);
        c.classList.toggle('used', !!used[nm] && st.selName !== nm);
      });
      slots.forEach(function (s) {
        var v = st.names[s.getAttribute('data-label')];
        s.textContent = v || '…';
        s.classList.toggle('f', !!v);
      });
    }
    var row2 = el('div', 'paint-row');
    if (nameMap) {
      row2.style.flexDirection = 'column';
      row2.style.flexWrap = 'nowrap';
      row2.style.alignItems = 'stretch';
      row2.style.gap = '8px';
    }
    var NS = 'http://www.w3.org/2000/svg';
    shapes.forEach(function (sh) {
      var cell = el('div', 'paint-cell');
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', sh.viewBox || '0 0 60 84');
      svg.setAttribute('class', 'paint-svg');
      svg.setAttribute('role', 'button');
      svg.setAttribute('tabindex', '0');
      svg.setAttribute('aria-label', sh.label || '');
      var skey = sh.label || String(shapes.indexOf(sh));
      st.painted = st.painted || {};
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', sh.path);
      p.setAttribute('fill', st.painted[skey] || '#fff8e7');
      if (st.painted[skey]) cell.classList.add('painted');
      p.setAttribute('stroke', '#6b5636');
      p.setAttribute('stroke-width', '2.5');
      p.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(p);
      var line = document.createElementNS(NS, 'path');
      line.setAttribute('d', 'M12 36Q30 44 48 36');
      line.setAttribute('fill', 'none');
      line.setAttribute('stroke', '#c9b48a');
      line.setAttribute('stroke-width', '2');
      svg.appendChild(line);
      function paintIt() {
        if (st.locked) return;
        p.setAttribute('fill', cur);
        cell.classList.add('painted');
        st.painted[skey] = cur;
        onChange();
      }
      svg.onclick = paintIt;
      svg.onkeydown = function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); paintIt(); }
      };
      cell.appendChild(svg);
      if (sh.label && !nameMap) cell.appendChild(el('div', 'paint-lbl', sh.label));
      if (nameMap) {
        var key = skey;
        svg.style.width = '56px';
        svg.style.flex = '0 0 auto';
        cell.style.display = 'flex';
        cell.style.alignItems = 'center';
        cell.style.justifyContent = 'center';
        cell.style.gap = '10px';
        cell.style.width = '100%';
        cell.style.maxWidth = 'none';
        var slot = el('button', 'slot', '…');
        slot.type = 'button';
        slot.setAttribute('data-label', key);
        slot.style.minWidth = '96px';
        slot.onclick = function () {
          if (st.locked) return;
          var k = this.getAttribute('data-label');
          if (st.selName == null) {
            if (st.names[k]) { delete st.names[k]; paintNames(); onChange(); }
            return;
          }
          Object.keys(st.names).forEach(function (x) { if (st.names[x] === st.selName) delete st.names[x]; });
          st.names[k] = st.selName;
          st.selName = null;
          paintNames();
          onChange();
        };
        slots.push(slot);
        cell.appendChild(slot);
      }
      row2.appendChild(cell);
    });
    wrap2.appendChild(row2);
    wrap2.appendChild(el('div', 'muted center', nameMap
      ? 'اختر لونا والمس الشكل، ثم اسما والخانة.'
      : 'اختر لونا ثم المس الشكل لتلوينه.'));
    var wants = b.want || null;
    var CNAME = { '#ffd43b': 'أصفر', '#4dabf7': 'أزرق', '#e8453c': 'أحمر', '#51cf66': 'أخضر', '#f2b705': 'ذهبي' };
    paintNames();
    return {
      el: wrap2,
      credit: function () {
        var good = 0, tot = 0;
        if (wants) {
          Object.keys(wants).forEach(function (k) { tot++; if (st.painted && st.painted[k] === wants[k]) good++; });
        }
        if (nameMap) {
          Object.keys(nameMap).forEach(function (k) { tot++; if (st.names && st.names[k] === nameMap[k]) good++; });
        }
        return tot ? good / tot : 0;
      },
      answered: function () {
        return !!(st.painted && Object.keys(st.painted).length) || !!(nameMap && Object.keys(st.names).length);
      },
      mark: function () {
        if (!wants && !nameMap) return;
        Array.prototype.forEach.call(row2.children, function (cell, i) {
          var lab = shapes[i] && shapes[i].label;
          if (!lab) return;
          var okCol = !wants || !(lab in wants) || !!(st.painted && st.painted[lab] === wants[lab]);
          var okName = !nameMap || !!(st.names && st.names[lab] === nameMap[lab]);
          cell.classList.add(okCol && okName ? 'ok' : 'no');
        });
        slots.forEach(function (s) { s.classList.remove('sel'); });
      },
      fix: function () {
        var out = [];
        if (wants) out.push('الألوان: ' + Object.keys(wants).map(function (k) { return k + ' ' + (CNAME[wants[k]] || wants[k]); }).join(' · '));
        if (nameMap) out.push('الأسماء: ' + Object.keys(nameMap).map(function (k) { return k + ' ← ' + nameMap[k]; }).join(' · '));
        return out.join(' — ');
      }
    };
  };

  /* ---------------- zone (put each item in its home) ---------------- */
  R.zone = function (b, st, onChange) {
    var wrap = el('div');
    st.place = st.place || {};
    st.sel = null;
    var pool = el('div', 'pool');
    var zoneBoxes = b.zones.map(function (z, zi) {
      var box = el('div', 'zone-box');
      box.appendChild(el('div', 'zt', z));
      var items = el('div', 'zone-items');
      box.appendChild(items);
      box.onclick = function () {
        if (st.locked || st.sel == null) return;
        st.place[st.sel] = zi;
        st.sel = null;
        paint();
        onChange();
      };
      wrap.appendChild(box);
      return items;
    });
    var chips = [];
    b.items.forEach(function (it, i) {
      var c = el('button', 'chip', it[0]);
      c.type = 'button';
      c.onclick = function () {
        if (st.locked) return;
        if (st.place[i] != null) { delete st.place[i]; st.sel = null; }
        else st.sel = st.sel === i ? null : i;
        paint();
        onChange();
      };
      chips.push(c);
    });
    function paint() {
      pool.innerHTML = '';
      zoneBoxes.forEach(function (z) { z.innerHTML = ''; });
      chips.forEach(function (c, i) {
        c.classList.toggle('sel', st.sel === i);
        if (st.place[i] != null) zoneBoxes[st.place[i]].appendChild(c);
        else pool.appendChild(c);
      });
    }
    wrap.insertBefore(pool, wrap.firstChild);
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        b.items.forEach(function (it, i) { if (st.place[i] === it[1]) good++; });
        return good / b.items.length;
      },
      answered: function () { return Object.keys(st.place).length > 0; },
      mark: function () {
        chips.forEach(function (c, i) {
          var ok = st.place[i] === b.items[i][1];
          c.classList.add(ok ? 'ok' : 'no');
          c.classList.remove('sel');
        });
      },
      fix: function () {
        return 'الأجوبة: ' + b.items.map(function (it) { return it[0] + ' ← ' + b.zones[it[1]]; }).join(' · ');
      }
    };
  };
  /* ---------------- table : classer des étiquettes dans des colonnes -------
     b.columns : noms des colonnes · b.items : étiquettes · b.answer : colonne
     de chaque étiquette. Tout est auto-noté : chaque étiquette bien placée
     rapporte sa part des points du bloc.                                  */
  R.table = function (b, st, onChange) {
    var wrap = el('div', 'tbl-wrap');
    st.put = st.put || [];
    var items = b.items || [], cols = b.columns || [];
    var bank = el('div', 'bank tbl-bank');
    var grid = el('div', 'tbl-grid');
    function paintBank() {
      bank.innerHTML = '';
      items.forEach(function (w, i) {
        if (st.put[i] != null) return;
        var c = el('button', 'chip' + (st.pick === i ? ' sel' : ''), w);
        c.type = 'button';
        c.dir = b.dir || 'rtl';
        c.onclick = function () {
          if (st.locked) return;
          st.pick = (st.pick === i) ? null : i;
          paintAll();
          onChange();
        };
        bank.appendChild(c);
      });
      if (!bank.children.length) bank.appendChild(el('div', 'muted tbl-done', '✓'));
    }
    function paintGrid() {
      grid.innerHTML = '';
      cols.forEach(function (name, ci) {
        var col = el('div', 'tbl-col');
        var head = el('button', 'tbl-head', name);
        head.type = 'button';
        head.dir = b.dir || 'rtl';
        head.onclick = function () {
          if (st.locked || st.pick == null) return;
          st.put[st.pick] = ci;
          st.pick = null;
          paintAll();
          onChange();
        };
        col.appendChild(head);
        var body = el('div', 'tbl-body');
        items.forEach(function (w, i) {
          if (st.put[i] !== ci) return;
          var c = el('button', 'chip placed', w);
          c.type = 'button';
          c.dir = b.dir || 'rtl';
          if (st.locked) c.classList.add(st.put[i] === b.answer[i] ? 'ok' : 'no');
          c.onclick = function () {
            if (st.locked) return;
            st.put[i] = null;
            paintAll();
            onChange();
          };
          body.appendChild(c);
        });
        col.appendChild(body);
        grid.appendChild(col);
      });
    }
    function paintAll() { paintBank(); paintGrid(); }
    paintAll();
    wrap.appendChild(bank);
    wrap.appendChild(grid);
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        items.forEach(function (w, i) { if (st.put[i] === b.answer[i]) good++; });
        return items.length ? good / items.length : 0;
      },
      answered: function () {
        return items.some(function (w, i) { return st.put[i] != null; });
      },
      mark: function () {
        st.locked = true;
        st.pick = null;
        paintAll();
      },
      fix: function () {
        return 'التصنيف: ' + items.map(function (w, i) {
          return w + ' ← ' + (cols[b.answer[i]] || '');
        }).join(' · ');
      }
    };
  };

  /* ---------------- bten : les blocs de base 10 ----------------
     mode 'build' : l'élève ajoute des centaines / dizaines / unités pour
     composer le nombre demandé.  mode 'read' : il lit les blocs et choisit
     le nombre.  b.answer = [centaines, dizaines, unités]. */
  R.bten = function (b, st, onChange) {
    var wrap = el('div', 'bten');
    var ans = b.answer || [0, 0, 0];
    function cell(sz) {
      var d = document.createElement('div');
      d.style.width = sz + 'px'; d.style.height = sz + 'px';
      d.style.border = '1px solid #9db3cc'; d.style.background = '#dbe7f6';
      d.style.borderRadius = '2px'; d.style.boxSizing = 'border-box';
      return d;
    }
    function flat() {
      var f = document.createElement('div');
      f.style.display = 'grid'; f.style.gridTemplateColumns = 'repeat(10,3px)';
      f.style.gap = '1px'; f.style.padding = '3px'; f.style.background = '#eef4fb';
      f.style.border = '1px solid #8fa8c8'; f.style.borderRadius = '4px';
      for (var i = 0; i < 100; i++) f.appendChild(cell(3));
      return f;
    }
    function rod() {
      var r = document.createElement('div');
      r.style.display = 'grid'; r.style.gridTemplateRows = 'repeat(10,3px)';
      r.style.gap = '1px'; r.style.padding = '3px'; r.style.background = '#eef4fb';
      r.style.border = '1px solid #8fa8c8'; r.style.borderRadius = '4px';
      for (var i = 0; i < 10; i++) r.appendChild(cell(3));
      return r;
    }
    function unit() { var u = cell(8); u.style.width = '8px'; u.style.height = '8px'; return u; }
    function fill(box, kind, n) {
      box.innerHTML = '';
      for (var i = 0; i < n; i++) box.appendChild(kind === 'h' ? flat() : kind === 't' ? rod() : unit());
    }
    if (b.mode === 'read') {
      var bxs = el('div', 'bten-blocks bten-read');
      ['h', 't', 'u'].forEach(function (k, i) {
        var g = el('div', 'bten-grp');
        fill(g, k, ans[i]);
        bxs.appendChild(g);
      });
      wrap.appendChild(bxs);
      var opts = el('div', 'bten-opts');
      var btns = [];
      (b.options || []).forEach(function (o, i) {
        var c = el('button', 'opt-chip bten-opt', String(o));
        c.type = 'button';
        c.onclick = function () { if (st.locked) return; st.pick = i; paintRead(); onChange(); };
        btns.push(c); opts.appendChild(c);
      });
      wrap.appendChild(opts);
      function paintRead() {
        btns.forEach(function (c, i) {
          c.classList.toggle('sel', st.pick === i);
          if (st.locked) c.classList.add(i === b.correct ? 'ok' : 'no');
        });
      }
      paintRead();
      return {
        el: wrap,
        credit: function () { return st.pick === b.correct ? 1 : 0; },
        answered: function () { return st.pick != null; },
        mark: function () { st.locked = true; paintRead(); },
        fix: function () { return 'العَدَدُ هُوَ ' + (b.options || [])[b.correct]; }
      };
    }
    st.h = st.h || 0; st.t = st.t || 0; st.u = st.u || 0;
    var total = el('div', 'bten-total');
    var cols = [['h', 'مِئَات'], ['t', 'عَشَرَات'], ['u', 'آحَاد']];
    var groups = [];
    cols.forEach(function (c, i) {
      var g = el('div', 'bten-col');
      g.appendChild(el('div', 'bten-head', c[1]));
      var val = el('div', 'bten-val', '0');
      var plus = el('button', 'bten-btn', '+'); plus.type = 'button';
      var minus = el('button', 'bten-btn', '−'); minus.type = 'button';
      plus.onclick = function () { if (st.locked) return; if (st[c[0]] < 9) { st[c[0]]++; paint(); onChange(); } };
      minus.onclick = function () { if (st.locked) return; if (st[c[0]] > 0) { st[c[0]]--; paint(); onChange(); } };
      var ctl = el('div', 'bten-ctl');
      ctl.appendChild(minus); ctl.appendChild(val); ctl.appendChild(plus);
      g.appendChild(ctl);
      var blk = el('div', 'bten-blocks');
      g.appendChild(blk);
      groups.push({ k: c[0], val: val, blk: blk, g: g, i: i });
      wrap.appendChild(g);
    });
    wrap.appendChild(total);
    function paint() {
      groups.forEach(function (gr) {
        gr.val.textContent = st[gr.k];
        fill(gr.blk, gr.k, st[gr.k]);
        gr.g.classList.remove('ok', 'no');
        if (st.locked) gr.g.classList.add(st[gr.k] === ans[gr.i] ? 'ok' : 'no');
      });
      total.textContent = 'العَدَدُ: ' + (st.h * 100 + st.t * 10 + st.u);
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        groups.forEach(function (gr) { if (st[gr.k] === ans[gr.i]) good++; });
        return good / 3;
      },
      answered: function () { return st.h + st.t + st.u > 0; },
      mark: function () { st.locked = true; paint(); },
      fix: function () { return 'التَّفْكِيكُ: ' + ans[0] + ' مِئَةً وَ' + ans[1] + ' عَشَرَاتٍ وَ' + ans[2] + ' آحَادًا.'; }
    };
  };

  /* ---------- les mots sur une image numérotée (Période 2) ----------
     Une scène avec des pastilles numérotées ; pour chaque numéro l'élève
     choisit le mot juste dans une liste. */
  R.arrows = function (b, st, onChange) {
    var wrap = el('div', 'arw');
    if (b.svg) {
      var art = el('div', 'arw-art');
      art.innerHTML = b.svg;
      wrap.appendChild(art);
    }
    st.pick = st.pick || {};
    var rows = [];
    (b.items || []).forEach(function (it, i) {
      var row = el('div', 'arw-row');
      row.appendChild(el('span', 'arw-n', String(it.n)));
      var box = el('div', 'arw-opts');
      var btns = [];
      R.shuffle(it.options || []).forEach(function (o) {
        var c = el('button', 'opt-chip', o);
        c.type = 'button';
        c.dir = 'ltr';
        c.onclick = function () {
          if (st.locked) return;
          st.pick[i] = (st.pick[i] === o) ? null : o;
          paint();
          onChange();
        };
        btns.push({ c: c, o: o });
        box.appendChild(c);
      });
      rows.push({ btns: btns, i: i });
      row.appendChild(box);
      wrap.appendChild(row);
    });
    function paint() {
      rows.forEach(function (r) {
        r.btns.forEach(function (x) { x.c.classList.toggle('sel', st.pick[r.i] === x.o); });
      });
    }
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        (b.items || []).forEach(function (it, i) { if (st.pick[i] === it.answer) good++; });
        return (b.items && b.items.length) ? good / b.items.length : 0;
      },
      answered: function () { return Object.keys(st.pick).length > 0; },
      mark: function () {
        rows.forEach(function (r) {
          r.btns.forEach(function (x) {
            x.c.disabled = true;
            if (x.o === b.items[r.i].answer) x.c.classList.add('ok');
            else if (st.pick[r.i] === x.o) x.c.classList.add('no');
          });
        });
      },
      fix: function () {
        var bad = (b.items || []).filter(function (it, i) { return st.pick[i] !== it.answer; }).length;
        if (!bad) return '';
        return (FR() ? 'Réponses : ' : 'الأجوبة: ') + b.items.map(function (it) { return it.n + ' — ' + it.answer; }).join(' · ');
      }
    };
  };

  /* ---------- le coloriage : choisir une couleur, toucher l'objet ---------- */
  var CLG = {
    'rouge': '#c0392b', 'jaune': '#f2c14e', 'vert': '#4f9d4f', 'bleu': '#3f7fd0',
    'gris': '#9aa7b1', 'noir': '#333333', 'violet': '#7a4bd0', 'beige': '#e8d8b8',
    'blanc': '#ffffff',
    /* الألوان بالعربية: نفس لوحة النشاط العلمي */
    'أحمر': '#c94b3b', 'أخضر': '#4aa564', 'أزرق': '#2f6fb8', 'أصفر': '#f7cf4a',
    'بني': '#9a6b4a', 'أبيض': '#ffffff', 'برتقالي': '#e8833a', 'أسود': '#333333',
    'رمادي': '#9aa7b1', 'بنفسجي': '#7a4bd0', 'وردي': '#e06a9a'
  };
  R.colorie = function (b, st, onChange) {
    var wrap = el('div', 'clg');
    if (b.say) {
      var line = el('div', 'clg-say', b.say);
      line.dir = 'ltr';
      wrap.appendChild(line);
    }
    var art = el('div', 'clg-art');
    art.innerHTML = b.svg || '';
    wrap.appendChild(art);
    var pal = el('div', 'clg-pal');
    var cur = null, swatches = [];
    R.shuffle(b.colors || []).forEach(function (c) {
      var sw = el('button', 'clg-sw');
      sw.type = 'button';
      var dot = el('span', 'clg-dot');
      dot.style.background = CLG[c] || '#ddd';
      sw.appendChild(dot);
      var nm = el('span', 'clg-name', c);
      nm.dir = 'ltr';
      sw.appendChild(nm);
      sw.onclick = function () {
        if (st.locked) return;
        cur = c;
        swatches.forEach(function (x) { x.sw.classList.toggle('sel', x.c === c); });
      };
      swatches.push({ sw: sw, c: c });
      pal.appendChild(sw);
    });
    wrap.appendChild(pal);
    st.col = st.col || {};
    var groups = [].slice.call(art.querySelectorAll('.cl-region'));
    groups.forEach(function (g) {
      g.addEventListener('click', function () {
        if (st.locked || !cur) return;
        var key = g.getAttribute('data-region');
        st.col[key] = cur;
        [].slice.call(g.querySelectorAll('.cf')).forEach(function (n) {
          n.setAttribute('fill', CLG[cur] || cur);
        });
        g.classList.add('on');
        onChange();
      });
    });
    return {
      el: wrap,
      credit: function () {
        var good = 0, tot = 0;
        (b.regions || []).forEach(function (r) {
          tot++;
          if (st.col[r.key] === r.answer) good++;
        });
        return tot ? good / tot : 0;
      },
      answered: function () { return Object.keys(st.col).length > 0; },
      mark: function (good) {
        groups.forEach(function (g) {
          var key = g.getAttribute('data-region');
          var want = (b.regions || []).filter(function (r) { return r.key === key; })[0];
          if (!want) return;
          g.classList.add(st.col[key] === want.answer ? 'ok' : 'no');
        });
      },
      fix: function () {
        var bad = (b.regions || []).filter(function (r) { return st.col[r.key] !== r.answer; }).length;
        if (!bad) return '';
        return (FR() ? 'Couleurs : ' : 'الأَلْوان: ') + (b.regions || []).map(function (r) { return r.label + ' — ' + r.answer; }).join(' · ');
      }
    };
  };

  /* ---------------- hotspot : toucher une partie de l'image ----------------
     b.img : une seule image ; b.regions : [{x,y,w,h,label,g?}] en % de l'image ;
     b.answer : numero du GROUPE juste. Les regions qui partagent le meme g
     sont toutes justes (deux canines, quatre dents de devant...). Sans g,
     chaque region est son propre groupe. Un appui hors des regions ne compte
     pas comme reponse. Note automatique (1 ou 0).                          */
  R.hotspot = function (b, st, onChange) {
    var wrap = el('div', 'hs-wrap');
    var box = el('div', 'hs-box');
    var img = el('img', 'hs-img');
    img.src = b.img; img.alt = ''; img.draggable = false;
    box.appendChild(img);
    var list = b.regions || [];
    function grp(i) { var r = list[i]; return (r && r.g != null) ? r.g : i; }
    var regs = [];
    list.forEach(function (r, i) {
      var d = el('button', 'hs-region');
      d.type = 'button';
      d.style.left = r.x + '%';
      d.style.top = r.y + '%';
      d.style.width = r.w + '%';
      d.style.height = r.h + '%';
      if (r.label) d.setAttribute('aria-label', r.label);
      d.onclick = function (e) {
        if (st.locked) return;
        if (e) { e.stopPropagation(); e.preventDefault(); }
        st.pick = (st.pick === i) ? null : i;
        paint(); onChange();
      };
      regs.push(d);
      box.appendChild(d);
    });
    function paint() {
      regs.forEach(function (d, i) { d.classList.toggle('sel', st.pick === i); });
    }
    box.onclick = function (e) {
      if (st.locked) return;
      if (e.target === img || e.target === box) { st.pick = null; paint(); onChange(); }
    };
    paint();
    wrap.appendChild(box);
    return {
      el: wrap,
      credit: function () { return (st.pick != null && grp(st.pick) === b.answer) ? 1 : 0; },
      answered: function () { return st.pick != null; },
      mark: function () {
        st.locked = true;
        regs.forEach(function (d, i) {
          d.disabled = true;
          if (grp(i) === b.answer) d.classList.add('ok');
          else if (st.pick === i) d.classList.add('no');
        });
      },
      fix: function () {
        if (st.pick != null && grp(st.pick) === b.answer) return '';
        var r = null;
        list.forEach(function (x, i) { if (!r && grp(i) === b.answer) r = x; });
        return (FR() ? 'Bonne reponse : ' : 'الْجَوَابُ: ') + (r ? (r.label || '') : '');
      }
    };
  };

  /* ---------------- tf : vrai / faux (صح / خطأ) ---------------- */
  R.tf = function (b, st, onChange) {
    var wrap = el('div', 'tf-wrap'), row = el('div', 'tf-row');
    var fr = FR();
    var opts = [
      { v: true, label: fr ? 'VRAI' : 'صَحِيح', cls: 'tf-t', ico: '✓' },
      { v: false, label: fr ? 'FAUX' : 'خَطَأ', cls: 'tf-f', ico: '✗' }
    ];
    var btns = [];
    function ansTxt(v) { return v ? (fr ? 'VRAI' : 'صَحِيح') : (fr ? 'FAUX' : 'خَطَأ'); }
    opts.forEach(function (o) {
      var btn = el('button', 'tf-btn ' + o.cls);
      btn.type = 'button';
      btn.dir = 'rtl';
      btn.appendChild(el('span', 'tf-ico', o.ico));
      btn.appendChild(el('span', 'tf-lbl', o.label));
      btn.dataset.v = o.v ? '1' : '0';
      btn.onclick = function () {
        if (st.locked) return;
        st.value = o.v;
        btns.forEach(function (x) { x.classList.toggle('sel', x === btn); });
        onChange();
      };
      btns.push(btn);
      row.appendChild(btn);
    });
    wrap.appendChild(row);
    return {
      el: wrap,
      credit: function () { return st.value != null && (!!st.value === !!b.answer) ? 1 : 0; },
      answered: function () { return st.value != null; },
      mark: function (good) {
        btns.forEach(function (x) {
          var v = x.dataset.v === '1';
          x.disabled = true;
          x.classList.remove('sel');
          if (v === !!b.answer) x.classList.add('ok');
          else if (st.value != null && v === !!st.value) x.classList.add('no');
        });
      },
      fix: function () {
        if (st.value != null && (!!st.value === !!b.answer)) return '';
        return (fr ? 'La bonne réponse : ' : 'الجواب الصحيح: ') + ansTxt(!!b.answer);
      }
    };
  };

  /* ---------------- jointcolor : colorier les articulations ----------------
     b.img ; b.colors : noms des couleurs ; b.regions : [{x,y,w,h,label,answer}]
     en % de l'image ; answer = nom de la couleur juste pour cette articulation. */
  var JC = { 'الأَحْمَر': '#d63a3a', 'الأَزْرَق': '#2f6fd0', 'الأَخْضَر': '#2ea05a' };
  function jcHex(c) { return JC[c] || '#888'; }
  R.jointcolor = function (b, st, onChange) {
    var wrap = el('div', 'jc-wrap');
    var box = el('div', 'hs-box');
    var img = el('img', 'hs-img');
    img.src = b.img; img.alt = ''; img.draggable = false;
    box.appendChild(img);
    var list = b.regions || [];
    var regs = [];
    st.paint = st.paint || {};
    list.forEach(function (r, i) {
      var d = el('button', 'hs-region jc-region');
      d.type = 'button';
      d.style.left = r.x + '%'; d.style.top = r.y + '%';
      d.style.width = r.w + '%'; d.style.height = r.h + '%';
      if (r.label) d.setAttribute('aria-label', r.label);
      d.onclick = function (e) {
        if (st.locked) return;
        if (e) { e.stopPropagation(); e.preventDefault(); }
        if (!st.cur) return;
        st.paint[i] = st.cur;
        paint(); onChange();
      };
      regs.push(d); box.appendChild(d);
    });
    function paint() {
      regs.forEach(function (d, i) {
        var c = st.paint[i];
        d.style.background = c ? jcHex(c) : '';
        d.style.opacity = c ? '.72' : '';
      });
    }
    var pal = el('div', 'clg-pal');
    var sws = [];
    (b.colors || []).forEach(function (c) {
      var sw = el('button', 'clg-sw');
      sw.type = 'button';
      var dot = el('span', 'clg-dot');
      dot.style.background = jcHex(c);
      sw.appendChild(dot);
      sw.appendChild(el('span', 'clg-name', c));
      sw.onclick = function () {
        if (st.locked) return;
        st.cur = c;
        sws.forEach(function (x) { x.sw.classList.toggle('sel', x.c === c); });
      };
      sws.push({ sw: sw, c: c });
      pal.appendChild(sw);
    });
    wrap.appendChild(box);
    wrap.appendChild(pal);
    paint();
    return {
      el: wrap,
      credit: function () {
        var good = 0;
        list.forEach(function (r, i) { if (st.paint[i] === r.answer) good++; });
        return list.length ? good / list.length : 0;
      },
      answered: function () { return Object.keys(st.paint).length > 0; },
      mark: function () {
        st.locked = true;
        regs.forEach(function (d, i) {
          d.disabled = true;
          d.classList.add(st.paint[i] === list[i].answer ? 'ok' : 'no');
          if (st.paint[i] !== list[i].answer) d.style.background = jcHex(list[i].answer);
        });
      },
      fix: function () {
        var bad = [];
        list.forEach(function (r, i) { if (st.paint[i] !== r.answer) bad.push(r.label + ' — ' + r.answer); });
        if (!bad.length) return '';
        return (FR() ? 'Couleurs : ' : 'الأَلْوان: ') + bad.join(' · ');
      }
    };
  };

  /* ---------------- jointarrow : relier un nom a un point de l'image ----------------
     b.img ; b.labels : noms ; b.regions : [{x,y,w,h,label}] zones invisibles ;
     b.answer : { nom: index de region } */
  R.jointarrow = function (b, st, onChange) {
    var NS = 'http://www.w3.org/2000/svg';
    var wrap = el('div', 'ja-wrap');
    var box = el('div', 'hs-box ja-box');
    var img = el('img', 'hs-img');
    img.src = b.img; img.alt = ''; img.draggable = false;
    box.appendChild(img);
    var list = b.regions || [];
    var regs = [];
    st.pairs = st.pairs || {};
    st.pick = st.pick || '';
    function svgEl(tag, at) { var n = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); }); return n; }
    var over = svgEl('svg', { 'class': 'ja-arrows' });
    list.forEach(function (r, i) {
      var d = el('button', 'hs-region ja-region');
      d.type = 'button';
      d.style.left = r.x + '%'; d.style.top = r.y + '%';
      d.style.width = r.w + '%'; d.style.height = r.h + '%';
      d.onclick = function (e) {
        if (st.locked) return;
        if (e) { e.stopPropagation(); e.preventDefault(); }
        if (!st.pick) return;
        Object.keys(st.pairs).forEach(function (k) { if (st.pairs[k] === i) delete st.pairs[k]; });
        st.pairs[st.pick] = i;
        st.pick = '';
        names.forEach(function (x) { x.btn.classList.remove('pick'); });
        draw(); onChange();
      };
      regs.push(d); box.appendChild(d);
    });
    var row = el('div', 'ja-names');
    var names = [];
    (b.labels || []).forEach(function (nm) {
      var btn = el('button', 'joint-name', nm);
      btn.type = 'button';
      btn.onclick = function () {
        if (st.locked) return;
        st.pick = nm;
        names.forEach(function (x) { x.btn.classList.toggle('pick', x.nm === nm); });
      };
      names.push({ nm: nm, btn: btn });
      row.appendChild(btn);
    });
    wrap.appendChild(box);
    wrap.appendChild(row);
    wrap.appendChild(over);
    function centre(node, host) {
      var a = node.getBoundingClientRect(), h = host.getBoundingClientRect();
      return { x: a.left - h.left + a.width / 2, y: a.top - h.top + a.height / 2 };
    }
    function draw() {
      var hb = wrap.getBoundingClientRect();
      over.setAttribute('viewBox', '0 0 ' + Math.max(1, hb.width) + ' ' + Math.max(1, hb.height));
      over.style.width = hb.width + 'px';
      over.style.height = hb.height + 'px';
      over.style.left = '0px';
      over.style.top = '0px';
      while (over.firstChild) over.removeChild(over.firstChild);
      Object.keys(st.pairs).forEach(function (nm) {
        var nb = names.filter(function (x) { return x.nm === nm; })[0];
        var rg = regs[st.pairs[nm]];
        if (!nb || !rg) return;
        var p1 = centre(nb.btn, wrap), p2 = centre(rg, wrap);
        var ln = svgEl('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#0f2a5c', 'stroke-width': 3, 'stroke-linecap': 'round' });
        over.appendChild(ln);
        over.appendChild(svgEl('circle', { cx: p2.x, cy: p2.y, r: 6, fill: '#0f2a5c' }));
      });
    }
    var t = setTimeout(draw, 60);
    return {
      el: wrap,
      credit: function () {
        var good = 0, tot = (b.labels || []).length;
        (b.labels || []).forEach(function (nm) { if (st.pairs[nm] === (b.answer || {})[nm]) good++; });
        return tot ? good / tot : 0;
      },
      answered: function () { return Object.keys(st.pairs).length > 0; },
      mark: function () {
        st.locked = true;
        var lines = [].slice.call(over.querySelectorAll('line'));
        var allOk = true;
        (b.labels || []).forEach(function (nm) {
          if (st.pairs[nm] !== (b.answer || {})[nm]) allOk = false;
        });
        lines.forEach(function (ln) { ln.setAttribute('stroke', allOk ? '#1e7d4f' : '#c0392b'); });
        if (!allOk) {
          /* montre la bonne liaison en vert */
          var hb = wrap.getBoundingClientRect();
          over.setAttribute('viewBox', '0 0 ' + Math.max(1, hb.width) + ' ' + Math.max(1, hb.height));
          (b.labels || []).forEach(function (nm) {
            var want = (b.answer || {})[nm];
            if (st.pairs[nm] === want) return;
            var nb = names.filter(function (x) { return x.nm === nm; })[0];
            var rg = regs[want];
            if (!nb || !rg) return;
            var p1 = centre(nb.btn, wrap), p2 = centre(rg, wrap);
            over.appendChild(svgEl('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#1e7d4f', 'stroke-width': 3, 'stroke-dasharray': '7 5', 'stroke-linecap': 'round' }));
          });
        }
        names.forEach(function (x) { x.btn.disabled = true; x.btn.classList.remove('pick'); });
      },
      fix: function () {
        var bad = (b.labels || []).filter(function (nm) { return st.pairs[nm] !== (b.answer || {})[nm]; });
        if (!bad.length) return '';
        return (FR() ? 'Relie : ' : 'الصَّواب: ') + bad.map(function (nm) {
          var r = list[(b.answer || {})[nm]];
          return nm + ' ← ' + ((r && r.label) || '');
        }).join(' · ');
      }
    };
  };

})();
