/* رائدة — Raida · the engine: routing, screens, scoring, theme, speech.
   One renderer for every subject; content lives in data/*.json.            */
(function () {
  'use strict';

  var DATA = {}, ORDER = [];
  (window.RAIDA_RAW || []).forEach(function (s) { DATA[s.id] = s; ORDER.push(s.id); });

  var app = document.getElementById('app');
  var S = { view: 'home', subject: null, model: null, ans: {}, checked: false, review: false, live: [] };

  /* ---------- tiny helpers ---------- */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  var SUBJ_ICON = {
    arabic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6.2C10 4.8 7.4 4.4 4.5 5v12.6c2.9-.6 5.5-.2 7.5 1.2 2-1.4 4.6-1.8 7.5-1.2V5c-2.9-.6-5.5-.2-7.5 1.2Z"/><path d="M12 6.2v12.6"/></svg>',
    french: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v18M8.5 21h7M12 7l-3 14M12 7l3 14M9.5 14h5"/></svg>',
    math: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><rect x="7.5" y="6" width="9" height="3.6" rx="1"/><circle cx="8.6" cy="13" r="1"/><circle cx="12" cy="13" r="1"/><circle cx="15.4" cy="13" r="1"/><circle cx="8.6" cy="17" r="1"/><circle cx="12" cy="17" r="1"/><circle cx="15.4" cy="17" r="1"/></svg>',
    science: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-4.4 8A2 2 0 0 0 7.4 20h9.2a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.6 15h8.8"/></svg>',
    islamic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.6c2.5 1.9 3.9 3.5 3.9 5.4H8.1c0-1.9 1.4-3.5 3.9-5.4Z"/><path d="M6 9.6h12V20H6z"/><path d="M3.6 20v-7M20.4 20v-7"/><path d="M10.4 20v-4.6h3.2V20"/></svg>'
  };
  var SUBJ_TINT = {
    arabic: ['#fde9d9', '#a34a0b'], french: ['#fbe7e6', '#b3261e'],
    math: ['#e4f3ee', '#0d6b50'], science: ['#e5eefb', '#17539a'],
    islamic: ['#e9f4e4', '#2c6e30']
  };

  var ICONS = {
    moon: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M21 13.2A8.6 8.6 0 1 1 10.8 3a7 7 0 0 0 10.2 10.2Z" fill="currentColor"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></g></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9.2v5.6h3.6L13 19V5L7.6 9.2H4Z" fill="currentColor"/><path d="M16.2 8.4a5.2 5.2 0 0 1 0 7.2" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M18.9 5.8a8.8 8.8 0 0 1 0 12.4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>'
  };
  window.RAIDA_ICON = function (n) { return ICONS[n] || ''; };

  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }
  function round4(n) { return Math.round(n * 4) / 4; }
  function fmt(n) { return (Math.round(n * 4) / 4).toString().replace('.25', ',25').replace('.5', ',5').replace('.75', ',75'); }
  function num(t) { var s = el('span', 'num', t); return s; }

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    store('raida.theme', t);
    var b = document.getElementById('theme-btn');
    if (b) {
      b.innerHTML = ICONS[t === 'dark' ? 'sun' : 'moon'];
      b.setAttribute('aria-label', t === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    }
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  /* ---------- speech ----------
     Trois chemins : le pont natif de l'application (TTS Android), puis
     speechSynthesis du WebView, puis rien. Sans voix, on cache simplement
     les boutons haut-parleur : aucun message d'erreur a l'ecran.          */
  var voiceOk = {};
  function bridge() {
    if (window.RaidaTTS && typeof window.RaidaTTS.speak === 'function') return window.RaidaTTS;
    if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') return window.AndroidTTS;
    if (window.Android && typeof window.Android.speak === 'function') return window.Android;
    if (window.NativeTTS && typeof window.NativeTTS.speak === 'function') return window.NativeTTS;
    return null;
  }
  function voicesFor(lang) {
    var synth = window.speechSynthesis;
    if (!synth || !synth.getVoices) return [];
    var want = (lang || 'ar').slice(0, 2).toLowerCase();
    return (synth.getVoices() || []).filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf(want) === 0;
    });
  }
  function hasVoice(lang) {
    if (bridge()) return true;
    var want = (lang || 'ar').slice(0, 2);
    if (voiceOk[want] != null) return voiceOk[want];
    voiceOk[want] = voicesFor(lang).length > 0;
    return voiceOk[want];
  }
  window.RAIDA_HAS_VOICE = hasVoice;
  /* pas de pave chiffres maison : l'enfant tape avec le clavier du telephone */
  if (window.RAIDA_NUMPAD == null) window.RAIDA_NUMPAD = false;
  function speakDiag() {
    try { if (window.RaidaTTS && typeof window.RaidaTTS.diagnose === 'function') return String(window.RaidaTTS.diagnose()); } catch (e) { }
    try {
      var v = (window.speechSynthesis && window.speechSynthesis.getVoices) ? window.speechSynthesis.getVoices() : [];
      return 'voices=' + v.length;
    } catch (e) { return 'no-voice-api'; }
  }
  function speakFailed(text, want) {
    /* on ne cache jamais le haut-parleur : on le dit, une fois, en petit */
    note('الصوت غير متاح الآن: ' + speakDiag());
    setTimeout(function () {
      try {
        var ok = !window.RaidaTTS || typeof window.RaidaTTS.ready !== 'function' || window.RaidaTTS.ready();
        if (ok) window.RAIDA_SPEAK(text, want);
      } catch (e) { }
    }, 900);
  }
  window.RAIDA_SPEAK = function (text, lang) {
    if (!text) return;
    var want = (lang || 'ar').slice(0, 2).toLowerCase();
    var b = bridge();
    if (b) {
      /* le pont natif normalise lui-meme la langue : on lui donne le tag de base */
      try {
        var r = b.speak(text, want);
        if (r !== false) return;
      } catch (e) { }
    }
    try {
      var synth = window.speechSynthesis;
      if (!synth || !window.SpeechSynthesisUtterance) { speakFailed(text, want); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = want;
      var v = voicesFor(lang)[0];
      if (v) u.voice = v;
      u.rate = 0.85;
      synth.cancel();
      synth.speak(u);
      if (!v) speakFailed(text, want);
    } catch (e) { speakFailed(text, want); }
  };
  /* le moteur du telephone charge ses voix apres le premier rendu */
  function refreshVoiceButtons() {
    /* on ne masque plus les boutons : le moteur natif peut arriver en retard */
    var any = hasVoice('ar') || hasVoice('fr');
    document.body.classList.toggle('no-tts', !any);
    Array.prototype.forEach.call(document.querySelectorAll('.q-say'), function (b) {
      b.style.display = '';
    });
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () { voiceOk = {}; refreshVoiceButtons(); };
    setTimeout(function () { voiceOk = {}; refreshVoiceButtons(); }, 600);
    setTimeout(function () { voiceOk = {}; refreshVoiceButtons(); }, 2500);
  }
  window.RAIDA_REFRESH_VOICE = refreshVoiceButtons;
  function note(msg) {
    var n = document.getElementById('speak-note');
    if (!n) return;
    n.textContent = msg;
    setTimeout(function () { if (n.textContent === msg) n.textContent = ''; }, 5000);
  }

  /* ---------- best scores ---------- */
  function bestKey(sid, mid) { return 'raida.best.' + sid + '.' + mid; }
  function best(sid, mid) { var v = store(bestKey(sid, mid)); return v == null ? null : parseFloat(v); }

  /* ---------- header ---------- */
  function header(opts) {
    opts = opts || {};
    var top = el('div', 'top');
    if (opts.back) {
      var b = el('button', 'back-btn', '→ رجوع');
      b.type = 'button';
      b.onclick = function () { location.hash = opts.back; };
      top.appendChild(b);
    }
    var prog = el('div', 'prog');
    prog.appendChild(el('b', null, 'المدرسة الرائدة'));
    prog.appendChild(el('span', null, 'المستوى الثاني ابتدائي'));
    top.appendChild(prog);
    top.appendChild(el('div', 'spacer'));
    var who = store('raida.name');
    var hello = el('button', 'hello');
    hello.type = 'button';
    hello.textContent = who ? 'مرحبا، ' + who : 'أدخل اسمك';
    hello.style.background = 'transparent';
    hello.style.border = '0';
    hello.style.color = '#cfd9ee';
    hello.onclick = function () { S.editName = true; route(); };
    top.appendChild(hello);
    var tb = el('button', 'icon-btn');
    tb.id = 'theme-btn';
    tb.type = 'button';
    tb.onclick = toggleTheme;
    top.appendChild(tb);
    app.appendChild(top);
    if (who) fitHello(hello, who);
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
  }

  /* le prenom doit tenir sur une ligne : on raccourcit le salut puis on
     reduit la taille, on ne coupe jamais le nom                            */
  function fitHello(node, name) {
    var variants = ['مرحبا، ' + name, name];
    requestAnimationFrame(function () {
      for (var i = 0; i < variants.length; i++) {
        node.textContent = variants[i];
        for (var fs = 15; fs >= 10; fs--) {
          node.style.fontSize = fs + 'px';
          if (node.scrollWidth <= node.clientWidth + 1) return;
        }
      }
    });
  }


  /* ---------- illustrations ----------
     Une image deja presente dans la donnee reste la reference. Sinon on met
     en avant les emojis de la question, et pour une operation simple on
     dessine les jetons a compter.                                          */
  var EMO_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu;
  function emojiOf(b) {
    var pool = [b.prompt || ''];
    (Array.isArray(b.items) ? b.items : []).forEach(function (x) { if (typeof x === 'string') pool.push(x); });
    (Array.isArray(b.pairs) ? b.pairs : []).forEach(function (x) { if (x && x[0]) pool.push(String(x[0])); });
    if (Array.isArray(b.left)) b.left.forEach(function (x) { pool.push(String(x)); });
    var txt = pool.join(' '), found = txt.match(EMO_RE) || [];
    var seen = [], out = [];
    found.forEach(function (e) {
      if (seen.indexOf(e) >= 0) return;
      seen.push(e); out.push(e);
    });
    return out.slice(0, 3);
  }
  function dotArt(n, cls) {
    var g = el('div', 'dots-group');
    for (var i = 0; i < n; i++) g.appendChild(el('span', 'dot ' + cls));
    return g;
  }
  function visualAid(b) {
    if (b.img || b.images || b.pairImg || b.leftImg || b.rightImg) return null;
    if (/^math/.test(String(b.id || ''))) return null;
    if (b.art) {
      var arow = el('div', 'art');
      arow.appendChild(el('span', 'emoji-art', b.art));
      return arow;
    }
    var m = /^(\d{1,2})\s*([+\-\u2212])\s*(\d{1,2})\s*=/.exec(String(b.prompt || '').trim());
    if (b.t === 'fill' && m) {
      var a = +m[1], op = m[2], c = +m[3];
      var box = el('div', 'art');
      box.appendChild(dotArt(a, 'a'));
      box.appendChild(el('div', 'art-op', op === '+' ? '+' : '\u2212'));
      box.appendChild(dotArt(c, 'b'));
      if (op !== '+') {
        var kids = box.firstChild.children;
        for (var k = 0; k < c && k < kids.length; k++) kids[kids.length - 1 - k].classList.add('cross');
      }
      return box;
    }
    var em = emojiOf(b);
    if (em.length) {
      var row = el('div', 'art');
      em.forEach(function (e) { row.appendChild(el('span', 'emoji-art', e)); });
      return row;
    }
    return null;
  }

  function welcomeCard() {
    var box = el('div', 'welcome');
    box.appendChild(el('h2', null, 'ما اسمك؟ يظهر في أعلى التطبيق وفي ورقة النتيجة.'));
    var row = el('div', 'row');
    var inp = el('input');
    inp.type = 'text';
    inp.placeholder = 'الاسم';
    inp.value = store('raida.name') || '';
    inp.maxLength = 24;
    inp.setAttribute('aria-label', 'اسم التلميذ');
    var btn = el('button', null, 'حفظ');
    btn.type = 'button';
    btn.onclick = function () {
      var v = (inp.value || '').trim();
      if (v) store('raida.name', v);
      S.editName = false;
      route();
    };
    inp.onkeydown = function (e) { if (e.key === 'Enter') btn.click(); };
    row.appendChild(inp);
    row.appendChild(btn);
    box.appendChild(row);
    return box;
  }

  /* ---------- home ---------- */
  var STAGES = [
    { n: 1, name: 'المرحلة الأولى', sub: 'نماذج جاهزة · خمس مواد', live: true },
    { n: 2, name: 'المرحلة الثانية', sub: 'قريبا', live: false },
    { n: 3, name: 'المرحلة الثالثة', sub: 'قريبا', live: false },
    { n: 4, name: 'المرحلة الرابعة', sub: 'قريبا', live: false }
  ];

  function viewHome() {
    S.view = 'home';
    app.classList.remove('fr');
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-soft');
    app.innerHTML = '';
    header({});
    /* bandeau du haut : en-tete du ministere (a droite) et carte au drapeau
       (a gauche), meme hauteur, petits, sur le fond de la page */
    var topRow = el('div', 'home-top');
    var mh = el('div', 'ministry');
    var mimg = el('img', 'm-light');
    mimg.src = 'img/ministry-trans.png';
    mimg.alt = 'المملكة المغربية · وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل';
    mimg.loading = 'eager';
    mh.appendChild(mimg);
    var mimgD = el('img', 'm-dark');
    mimgD.src = 'img/ministry-header-dark.png';
    mimgD.alt = mimg.alt;
    mimgD.loading = 'eager';
    mh.appendChild(mimgD);
    topRow.appendChild(mh);
    var mapImg = el('img', 'map');
    mapImg.src = 'img/maroc-drapeau.svg';
    mapImg.onerror = function () { this.onerror = null; this.src = 'img/maroc-drapeau.png'; };
    mapImg.alt = 'خريطة المغرب بعلم المملكة';
    topRow.appendChild(mapImg);
    app.appendChild(topRow);
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, 'نماذج روائز'));
    var lvl = el('div', 'level');
    lvl.innerHTML = 'المستوى الثاني <i>ابتدائي</i>';
    hero.appendChild(lvl);
    hero.appendChild(el('p', null, 'اختر المرحلة، ثم المادة.'));
    app.appendChild(hero);
    if (!store('raida.name') || S.editName) {
      app.classList.add('firstrun');
      app.appendChild(welcomeCard());
    } else {
      app.classList.remove('firstrun');
    }

    STAGES.forEach(function (st) {
      var card = el('button', 'stage ' + (st.live ? 'on' : 'soon'));
      card.type = 'button';
      var head = el('div', 'st-head');
      head.appendChild(el('div', 'st-num', String(st.n)));
      var txt = el('div');
      txt.appendChild(el('div', 'st-title', st.name));
      txt.appendChild(el('div', 'st-sub', st.live ? st.sub : 'ستُضاف نماذج هذه المرحلة في تحديث قادم'));
      head.appendChild(txt);
      card.appendChild(head);
      if (st.live) {
        card.appendChild(el('div', 'go', 'افتح المواد ←'));
        card.onclick = function () { location.hash = '#/stage/1'; };
      } else {
        var badge = el('div', 'badge-soon', 'قريبا');
        head.insertBefore(badge, head.firstChild);
        var promise = el('div', 'promise', 'نعمل عليها: نماذج هذه المرحلة ستصل في تحديث مجاني، بلا إعلانات وتبقى تعمل بلا إنترنت.');
        card.appendChild(promise);
        card.onclick = function () {
          promise.style.outline = '3px solid var(--accent)';
          setTimeout(function () { promise.style.outline = 'none'; }, 900);
        };
      }
      app.appendChild(card);
    });

    var foot = el('div', 'center muted');
    foot.style.margin = '18px 0 6px';
    foot.style.fontSize = '.85rem';
    foot.textContent = 'يعمل بلا إنترنت · بلا إعلانات · بلا تتبع';
    app.appendChild(foot);

    /* mention finale : application gratuite, sans but lucratif */
    var note = el('div', 'home-note');
    note.textContent = 'هذا التطبيق مجاني وليس للربح، وهو دعوة للوالدين لمساعدة أبنائهم على المراجعة.';
    app.appendChild(note);
  }

  /* ---------- subject list (stage 1) ---------- */
  function viewStage() {
    S.view = 'stage';
    app.classList.remove('fr');
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-soft');
    app.innerHTML = '';
    header({ back: '#/' });
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, 'المرحلة الأولى'));
    var lv2 = el('div', 'level');
    lv2.innerHTML = 'المستوى الثاني <i>ابتدائي</i>';
    hero.appendChild(lv2);
    hero.appendChild(el('p', null, 'خمس مواد · تصحيح آلي · نقطة على 10'));
    app.appendChild(hero);
    ORDER.forEach(function (sid) {
      var s = DATA[sid];
      var b = el('button', 'subject');
      b.type = 'button';
      b.style.setProperty('--accent', s.accent);
      b.style.setProperty('--accent-soft', s.soft || s.accent + '22');
      var tint = SUBJ_TINT[sid] || ['#e7ecf7', '#0f2a5c'];
      b.style.setProperty('--tint', tint[0]);
      b.style.setProperty('--icon', tint[1]);
      var ico = el('div', 's-ico');
      ico.innerHTML = SUBJ_ICON[sid] || '';
      b.appendChild(ico);
      var txt = el('div');
      txt.style.flex = '1';
      txt.appendChild(el('div', 's-name', s.name));
      var n = s.models.length;
      txt.appendChild(el('div', 's-meta', n + ' نماذج · ' + s.note));
      b.appendChild(txt);
      b.appendChild(el('div', 'chev', '‹'));
      var bests = s.models.map(function (m) { return best(sid, m.id); }).filter(function (v) { return v != null; });
      if (bests.length) {
        var mx = Math.max.apply(null, bests);
        var sb = el('div', 's-best', '🏅 ');
        sb.appendChild(num(fmt(mx) + '/10'));
        b.appendChild(sb);
      }
      b.onclick = function () { location.hash = '#/s/' + sid; };
      app.appendChild(b);
    });
  }

  /* ---------- subject: model list ---------- */
  function viewSubject(sid) {
    var s = DATA[sid];
    if (!s) { location.hash = '#/stage/1'; return; }
    S.view = 'subject';
    S.subject = s;
    app.classList.toggle('fr', s.lang === 'fr');
    app.innerHTML = '';
    header({ back: '#/stage/1' });
    document.documentElement.style.setProperty('--accent', s.accent);
    document.documentElement.style.setProperty('--accent-soft', s.soft || s.accent + '22');
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, s.name));
    hero.appendChild(el('p', null, s.models.length + ' نماذج · اضغط على نموذج لتبدأ'));
    app.appendChild(hero);

    var groups = [];
    s.models.forEach(function (m, i) {
      var g = m.group || 'نماذج';
      if (groups.indexOf(g) < 0) groups.push(g);
    });
    groups.forEach(function (g) {
      app.appendChild(el('div', 'group-title', g));
      s.models.forEach(function (m, i) {
        if ((m.group || 'نماذج') !== g) return;
        var card = el('button', 'model-card');
        card.type = 'button';
        card.appendChild(el('div', 'm-num', String(m.num || (i + 1))));
        var txt = el('div');
        txt.appendChild(el('div', 'm-title', m.title));
        txt.appendChild(el('div', 'm-meta', m.subtitle || ''));
        card.appendChild(txt);
        var b = best(sid, m.id);
        if (b != null) {
          var mb = el('div', 'm-best', '🏅 ');
          mb.appendChild(num(fmt(b) + '/10'));
          card.appendChild(mb);
        }
        card.onclick = function () { location.hash = '#/s/' + sid + '/m/' + i; };
        app.appendChild(card);
      });
    });
  }

  /* ---------- model runner ---------- */
  function viewModel(sid, mi) {
    var s = DATA[sid];
    if (!s || !s.models[mi]) { location.hash = '#/s/' + sid; return; }
    var m = s.models[mi];
    S.view = 'model';
    S.subject = s;
    app.classList.toggle('fr', s.lang === 'fr');
    S.model = m;
    S.checked = false;
    S.review = false;
    S.live = [];
    S.lastResult = null;
    app.innerHTML = '';
    header({ back: '#/s/' + sid });
    document.documentElement.style.setProperty('--accent', s.accent);
    document.documentElement.style.setProperty('--accent-soft', s.soft || s.accent + '22');

    /* head + progress */
    var head = el('div', 'run-head');
    var top = el('div', 'rh-top');
    var tt = el('div');
    tt.style.flex = '1';
    tt.appendChild(el('div', 'rh-title', m.title));
    tt.appendChild(el('div', 'rh-sub', m.subtitle || s.name));
    top.appendChild(tt);
    head.appendChild(top);
    var prog = el('div', 'progress');
    var fill = el('i');
    prog.appendChild(fill);
    head.appendChild(prog);
    var lab = el('div', 'progress-label', '0 من 0');
    head.appendChild(lab);
    app.appendChild(head);

    var qnum = 0;
    var totalScored = 0;
    m.sections.forEach(function (sec) { sec.blocks.forEach(function (b) { if (isScored(b)) totalScored++; }); });

    var body = el('div');
    app.appendChild(body);
    var steps = [];
    var fr = s.lang === 'fr';

    /* consigne d'un bloc : son propre enonce s'il en a un, sinon le libelle du type */
    /* texte propre a l'item : son enonce, ou l'etiquette qu'il porte lui-meme */
    function cardPrompt(b) {
      if (b.label) return b.label;
      /* comparaison : les deux nombres sont dessines dans la carte, l'enonce
         («618 … 681») ne serait qu'un doublon */
      if (b.t === 'compare' && b.mode === 'sign') return '';
      var p = String(b.prompt == null ? '' : b.prompt).trim();
      if (p && !/\{\d*\}|_{2,}/.test(p)) return p;
      return '';
    }
    /* etiquette generique du type : imprimee une seule fois, dans l'entete de section */
    function genLabel(b) {
      var templ = /\{\d*\}|_{2,}/.test(b.prompt || '');
      var lab = null;
      if (b.t === 'fill' && templ) {
        var numAns = (b.answers || []).length && (b.answers || []).every(function (a) {
          return /^[\d.,\u0660-\u0669]+$/.test(String(a).trim());
        });
        var typed = numAns && !(b.bank && b.bank.length);
        lab = fr ? (typed ? 'Écris la réponse' : 'Choisis la réponse') : (typed ? 'أكتب الجواب' : 'اختر الجواب');
      }
      else if (b.t === 'nline' || b.t === 'nljump') lab = fr ? 'Écris la réponse' : 'أكتب الجواب';
      else if (b.t === 'nlmatch') lab = fr ? 'Relie par un trait' : 'صل بخط';
      else if (b.t === 'chain') lab = fr ? 'Écris les nombres dans l\'ordre' : 'أكتب الأعداد بالترتيب';
      else if (b.t === 'ordstory') lab = fr ? 'Range du plus grand au plus petit' : 'أرتب من الأكبر إلى الأصغر';
      else if (b.t === 'shapeseq') lab = fr ? 'Choisis la forme qui continue' : 'أختار الشكل المناسب';
      else if (b.t === 'shapedraw') lab = fr ? 'Dessine et colorie les formes manquantes' : 'أرسم الشكلين الناقصين وألوّنهما';
      else if (b.t === 'compare') lab = fr ? 'Mets le signe qui convient' : 'أضع الرمز المناسب';
      else if (b.t === 'cmpmiddle') lab = fr ? 'Mets le signe qui convient' : 'أضع الرمز المناسب';
      else if (b.t === 'ordslots') lab = fr ? 'Range les nombres' : 'أرتب الأعداد';
      else if (b.t === 'vsetup') lab = fr ? 'Pose et calcule' : 'أنجز العملية';
      else if (b.t === 'select') lab = fr ? 'Choisis le mot qui convient'
        : (/^math/.test(String(b.id || '')) ? 'أختار الجواب' : 'أختار الكلمة المناسبة');
      else if (b.t === 'check') lab = fr ? 'Coche si la phrase est correcte' : 'أعلّم إن كانت العبارة صحيحة';
      return lab || '';
    }
    function headOf(b) { return cardPrompt(b) || genLabel(b); }
    /* une ligne trop large se reduit, elle ne se coupe pas */
    function fitCard(card) {
      var cs = window.getComputedStyle(card);
      var avail = card.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      if (!(avail > 40)) return;
      Array.prototype.forEach.call(card.querySelectorAll(
        '.oneline, .shp-line, .nl-row, .shq-row, .ords-row, .cmp-row, .ord-chain, .chn-chain, .paint-row, .opts.one-row'
      ), function (row) {
        row.style.whiteSpace = 'nowrap';
        var base = parseFloat(window.getComputedStyle(row).fontSize) || 16;
        var ins = Array.prototype.slice.call(row.querySelectorAll('input, .ords-in, .ord-in'));
        var baseW = ins.map(function (i) { return i.getBoundingClientRect().width; });
        var size = base, guard = 0;
        while (row.scrollWidth > avail + 1 && size > base * 0.5 && guard++ < 80) {
          size -= 0.5;
          row.style.fontSize = size + 'px';
          var k = size / base;
          ins.forEach(function (i, n) {
            i.style.minWidth = '0';
            i.style.width = Math.max(26, Math.round(baseW[n] * k)) + 'px';
          });
        }
      });
    }
    /* un item court (une expression et sa case) se range dans une grille a deux colonnes */
    function isCompact(b) {
      if (b.t !== 'fill' || b.img || (b.bank && b.bank.length)) return false;
      var p2 = String(b.prompt || '');
      if (!/\{\d*\}|_{2,}/.test(p2)) return false;
      if ((b.answers || []).length > 1) return false;
      var plain = p2.replace(/\{\d*\}|_{2,}/g, '').trim();
      return plain.length <= 12 && /[0-9\u0660-\u0669]/.test(plain);
    }

    m.sections.forEach(function (sec, si) {
      var shead = el('div', 'section-head');
      shead.appendChild(el('span', 'code', sec.code || ''));
      shead.appendChild(el('span', 'ttl', sec.title || ''));
      shead.appendChild(el('span', 'pts', fmt(sec.points) + ' نقطة'));
      var counts = {}, order = [];
      sec.blocks.forEach(function (b) {
        if (!isScored(b)) return;
        if (cardPrompt(b)) return;           /* l'item porte son propre enonce */
        var l = genLabel(b);
        if (!l) return;
        if (!counts[l]) { counts[l] = 0; order.push(l); }
        counts[l]++;
      });
      var secInstr = order.length
        ? order.slice().sort(function (a, b2) { return counts[b2] - counts[a]; })[0]
        : '';
      /* pas de doublon : si la consigne repete le titre de la section, le titre suffit */
      var normTxt = function (t) {
        return String(t || '').replace(/[\u064B-\u0652\u0640]/g, '')
          .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
          .replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase();
      };
      var secInstrShown = secInstr;
      if (secInstr) {
        var a1 = normTxt(secInstr), b1 = normTxt(sec.title);
        if (a1 && b1 && (b1.indexOf(a1) >= 0 || a1.indexOf(b1) >= 0)) secInstrShown = '';
      }
      if (secInstrShown) shead.appendChild(el('div', 'sec-instr', secInstrShown));
      body.appendChild(shead);
      var grid = null;
      sec.blocks.forEach(function (b) {
        if (b.t === 'text' || b.t === 'say' || b.t === 'img' || b.t === 'page' || b.t === 'note' || b.t === 'list') {
          var r0 = renderBlock(b, null);
          body.appendChild(r0.el);
          steps.push({ el: r0.el, plain: true, sec: sec });
          return;
        }
        qnum++;
        var card = el('div', 'q-card');
        var qh = el('div', 'q-head');
        var template0 = /\{\d*\}|_{2,}/.test(b.prompt || '');
        var fr0 = s.lang === 'fr';
        var headLabel = genLabel(b);
        var ownPrompt = cardPrompt(b);
        var rawPrompt = String(b.prompt == null ? '' : b.prompt).trim();
        var headPrompt = ownPrompt || headLabel;
        var headIsLabel = !!headPrompt && headPrompt !== ownPrompt;
        var sp = el('button', 'q-say');
        sp.innerHTML = ICONS.speaker;
        sp.type = 'button';
        sp.setAttribute('aria-label', 'اسمع السؤال');
        sp.onclick = function () {
          var spoken = b.say || (headIsLabel ? (headLabel ? headLabel + '. ' : '') + (rawPrompt || '') : rawPrompt) || '';
          window.RAIDA_SPEAK(spoken, b.lang || s.lang || 'ar');
        };
        qh.appendChild(sp);
        var head = headPrompt
          ? { prompt: headPrompt, prompt_note: b.prompt_note, dir: b.dir }
          : b;
        var pr = window.RAIDA_TYPES.promptEl(head, b.dir || (s.lang === 'fr' ? 'ltr' : 'rtl'));
        pr.style.flex = '1';
        qh.appendChild(pr);
        /* l'etiquette generique est deja dans l'entete de la section : la carte
           ne garde que son enonce propre, le haut-parleur reste. */
        var hidePr = !headPrompt || headPrompt === secInstr || (b.t === 'compare' && b.mode === 'sign');
        if (hidePr) pr.style.display = 'none';
        card.appendChild(qh);
        if (Array.isArray(b.sents) && b.sents.length) {
          card.appendChild(el('div', 'sents-pin', b.sents.map(function (t, i) { return (i + 1) + '. ' + t; }).join('\n')));
        }
        var aid = visualAid(b);
        if (aid) {
          card.appendChild(aid);
          /* l'emoji deja dessine en grand ne se repete pas dans la consigne */
          if (pr && !b.prompt_note) {
            var cleaned = (pr.textContent || '').replace(EMO_RE, '').replace(/\s{2,}/g, ' ').trim();
            if (cleaned && cleaned !== (pr.textContent || '').trim()) pr.textContent = cleaned;
          }
        }
        var headText = (pr.textContent || '').trim();
        var spokenText = b.say || (headIsLabel ? (headLabel ? headLabel + '. ' : '') + (rawPrompt || '') : rawPrompt) || '';
        var qbody = el('div', 'q-body');
        card.appendChild(qbody);
        var inst = renderBlock(b, card);
        qbody.appendChild(inst.el);
        if (window.RAIDA_TYPES.pads) window.RAIDA_TYPES.pads(qbody);
        if (isCompact(b)) {
          if (!grid) { grid = el('div', 'qgrid'); body.appendChild(grid); }
          grid.appendChild(card);
        } else {
          grid = null;
          body.appendChild(card);
        }
        fitCard(card);
        S.live.push({ b: b, inst: inst, card: card, sec: sec });
      });
    });

    /* ---- barre du bas : un seul bouton de correction pour tout le modele ---- */
    var bar = el('div', 'bar');
    var chk = el('button', 'primary', '✅ تصحيح');
    chk.type = 'button';
    chk.onclick = function () { checkModel(sid, mi); };
    var rst = el('button', 'ghost', '🔄 إعادة');
    rst.type = 'button';
    rst.onclick = function () { viewModel(sid, mi); };
    bar.appendChild(chk);
    bar.appendChild(rst);
    app.appendChild(bar);
    S.bar = { chk: chk, el: bar };

    function updateProgress() {
      var done = S.live.filter(function (x) { return x.inst.answered(); }).length;
      var pct = totalScored ? Math.round(done / totalScored * 100) : 0;
      fill.style.width = pct + '%';
      lab.textContent = done + ' من ' + totalScored + ' سؤالا';
    }
    S.updateProgress = updateProgress;
    updateProgress();
    window.scrollTo(0, 0);
  }

  function isScored(b) {
    if (b.t === 'text' || b.t === 'say' || b.t === 'img' || b.t === 'page' || b.t === 'note' || b.t === 'list') return false;
    return b.points !== 0;
  }

  function renderBlock(b, card) {
    var st = S.ans[b.id] || (S.ans[b.id] = {});
    var fn = window.RAIDA_TYPES[b.t];
    if (!fn) {
      var d = el('div', 'muted', 'نوع غير معروف: ' + b.t);
      return { el: d, credit: function () { return 0; }, answered: function () { return false; }, mark: function () { }, fix: function () { return ''; } };
    }
    var inst = fn(b, st, function () { if (S.updateProgress) S.updateProgress(); });
    if (b.img && b.t !== 'blocks' && b.t !== 'text' && !(b.t === 'paint' && b.kind === 'doc')) {
      var im = el('img', 'q-img' + (b.wide ? ' q-img-full' : ''));
      im.src = b.img;
      im.alt = '';
      inst.el.insertBefore(im, inst.el.firstChild);
    }
    return inst;
  }

  /* ---------- scoring ---------- */
  function scoreModel(m) {
    var out = [];
    m.sections.forEach(function (sec) {
      var got = 0, max = 0;
      sec.blocks.forEach(function (b) {
        if (!isScored(b)) return;
        var p = b.points == null ? 1 : b.points;
        max += p;
        var entry = S.live.filter(function (x) { return x.b === b; })[0];
        if (entry) got += entry.inst.credit() * p;
      });
      var raw = max ? got / max * sec.points : 0;
      var sc = sec.round === 'half' ? Math.round(raw * 2) / 2 : round4(raw);
      out.push({ code: sec.code, title: sec.title, points: sec.points, got: got, max: max, score: sc });
    });
    var sumP = out.reduce(function (a, x) { return a + x.points; }, 0);
    var sumS = out.reduce(function (a, x) { return a + x.score; }, 0);
    var total;
    if (m.totalDiv) total = round4(sumS / m.totalDiv);
    else total = sumP ? round4(sumS * 10 / sumP) : 0;
    return { sections: out, total: total };
  }

  function checkModel(sid, mi) {
    if (S.checked) return;
    S.checked = true;
    if (S.bar && S.bar.chk) {
      S.bar.chk.textContent = '✓ تم التصحيح';
      S.bar.chk.disabled = true;
    }
    var m = S.model;
    var res = scoreModel(m);
    S.lastResult = res;
    S.live.forEach(function (x) {
      if (!isScored(x.b)) {
        /* bloc non note (coloriage libre) : on accuse reception, sans note */
        x.card.classList.add('done');
        x.inst.el.appendChild(el('div', 'done-badge', '✓ تم'));
        x.inst.el.querySelectorAll('input,select,textarea,button').forEach(function (n) {
          if (n.tagName !== 'BUTTON') n.disabled = true;
        });
        return;
      }
      var c = x.inst.credit();
      x.inst.mark(c >= 0.999);
      x.card.classList.add(c >= 0.999 ? 'ok' : 'no');
      var f = x.inst.fix();
      if (c < 0.999 && f) {
        var fe = el('div', 'fix', f);
        x.inst.el.appendChild(fe);
      }
      x.inst.el.querySelectorAll('input,select,textarea,button').forEach(function (n) {
        if (n.tagName !== 'BUTTON') n.disabled = true;
      });
    });
    S.live.forEach(function (x) { S.ans[x.b.id].locked = true; });

    /* best score */
    var key = bestKey(sid, m.id);
    var prev = best(sid, m.id);
    if (prev == null || res.total > prev) store(key, String(res.total));

    showResult(res, sid, mi);
  }

  function encouraging(t) {
    if (t >= 9) return ['🏆', 'ممتاز! أنت بطل.'];
    if (t >= 7) return ['🌟', 'أحسنت! بقي القليل للقمة.'];
    if (t >= 5) return ['👏', 'جيد! راجع أخطاءك وستتحسن.'];
    return ['💪', 'لا تيأس! كل محاولة تعلّمك شيئا.'];
  }

  function showResult(res, sid, mi) {
    if (S.bar && S.bar.el && S.bar.el.parentNode) S.bar.el.parentNode.removeChild(S.bar.el);
    var box = el('div', 'result');
    box.id = 'result-box';
    var ring = el('div', 'score-ring');
    ring.style.setProperty('--p', Math.max(0, Math.min(100, res.total * 10)));
    var inner = el('div', 'center');
    inner.appendChild(el('div', 'val', fmt(res.total)));
    inner.appendChild(el('div', 'of', 'من 10'));
    ring.appendChild(inner);
    box.appendChild(ring);
    var e = encouraging(res.total);
    box.appendChild(el('div', 'stars', e[0]));
    box.appendChild(el('div', 'msg', e[1]));
    var who = store('raida.name');
    if (who) box.appendChild(el('div', 'who', 'النقطة لـ ' + who));
    var det = el('div', 'detail');
    res.sections.forEach(function (s) {
      var r = el('div', 'row2');
      r.appendChild(el('span', null, (s.code ? s.code + ' · ' : '') + (s.title || '')));
      var b = el('b', 'num', fmt(s.score) + ' / ' + s.points);
      r.appendChild(b);
      det.appendChild(r);
    });
    box.appendChild(det);

    var acts = el('div', 'result-actions');
    var again = el('button', 'primary', '🔄 أعد المحاولة');
    again.type = 'button';
    again.onclick = function () { S.ans = {}; viewModel(sid, mi); };
    var review = el('button', 'ghost', '🔍 راجع أخطائي');
    review.type = 'button';
    review.onclick = function () { reviewMistakes(sid, mi); };
    acts.appendChild(again);
    acts.appendChild(review);
    if (window.html2pdf) {
      var pdf = el('button', 'ghost', '📄 حمّل النتيجة PDF');
      pdf.type = 'button';
      pdf.onclick = function () {
        try {
          window.html2pdf().from(box).set({ margin: 10, filename: 'raida-resultat.pdf' }).save();
        } catch (err) { }
      };
      acts.appendChild(pdf);
    }
    box.appendChild(acts);
    app.appendChild(box);
    var hd = document.querySelector('.top');
    var off = (hd ? hd.offsetHeight : 0) + 10;
    window.scrollTo(0, box.getBoundingClientRect().top + window.pageYOffset - off);
  }

  function reviewMistakes(sid, mi) {
    var m = S.model;
    app.innerHTML = '';
    header({ back: '#/s/' + sid });
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, 'أخطائي في ' + m.title));
    hero.appendChild(el('p', null, 'راجع هذه الأسئلة ثم أعد المحاولة.'));
    app.appendChild(hero);
    var qnum = 0, shown = 0;
    m.sections.forEach(function (sec) {
      var items = S.live.filter(function (x) { return x.sec === sec && x.inst.credit() < 0.999; });
      if (!items.length) return;
      var shead = el('div', 'section-head');
      shead.appendChild(el('span', 'code', sec.code || ''));
      shead.appendChild(el('span', 'ttl', sec.title || ''));
      app.appendChild(shead);
      items.forEach(function (x) {
        shown++;
        var card = el('div', 'q-card no');
        var qh = el('div', 'q-head');
        qh.appendChild(el('div', 'q-num', '✕'));
        var pr = window.RAIDA_TYPES.promptEl(x.b, x.b.dir || (S.subject.lang === 'fr' ? 'ltr' : 'rtl'));
        pr.style.flex = '1';
        qh.appendChild(pr);
        card.appendChild(qh);
        var body = el('div', 'q-body');
        body.appendChild(x.inst.el);
        card.appendChild(body);
        var f = x.inst.fix();
        if (f) card.appendChild(el('div', 'fix', f));
        app.appendChild(card);
      });
    });
    if (!shown) app.appendChild(el('div', 'center muted', 'لا أخطاء! نتيجة كاملة. 🎉'));
    var bar = el('div', 'bar');
    var again = el('button', 'primary', '🔄 أعد المحاولة');
    again.type = 'button';
    again.onclick = function () { S.ans = {}; viewModel(sid, mi); };
    bar.appendChild(again);
    app.appendChild(bar);
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  function route() {
    window.scrollTo(0, 0);
    var h = (location.hash || '#/').replace(/^#/, '');
    var parts = h.split('/').filter(Boolean);
    if (parts[0] === 'stage') { viewStage(); return; }
    if (parts[0] === 's' && parts[1]) {
      if (parts[2] === 'm' && parts[3] != null) { viewModel(parts[1], parseInt(parts[3], 10)); return; }
      viewSubject(parts[1]); return;
    }
    viewHome();
  }

  window.addEventListener('hashchange', function () {
    S.ans = {};
    route();
  });

  /* test hook: lets the build check answer every question without guessing
     at the DOM. Not used by the app itself. */
  window.RAIDA_TEST = {
    live: function () { return S.live; },
    state: function () { return S; },
    score: function () { return S.lastResult || scoreModel(S.model); },
    check: function (sid, mi) { checkModel(sid, mi); }
  };

  /* ---------- boot ---------- */
  var saved = store('raida.theme');
  document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  if (!ORDER.length) {
    app.innerHTML = '<div style="padding:24px;text-align:center">لم تُوجد بيانات. شغّل <b>python3 build/build.py</b> أولا.</div>';
  } else {
    route();
  }
})();
