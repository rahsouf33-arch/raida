/* رائدة — Raida · the engine: routing, screens, scoring, theme, speech.
   One renderer for every subject; content lives in data/*.json.            */
(function () {
  'use strict';

  var DATA = {}, ORDER = [];
  (window.RAIDA_RAW || []).forEach(function (s) { DATA[s.id] = s; ORDER.push(s.id); });

  var app = document.getElementById('app');
  var S = { view: 'home', stage: 1, subject: null, model: null, ans: {}, checked: false, review: false, live: [] };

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
    speaker: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9.2v5.6h3.6L13 19V5L7.6 9.2H4Z" fill="currentColor"/><path d="M16.2 8.4a5.2 5.2 0 0 1 0 7.2" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M18.9 5.8a8.8 8.8 0 0 1 0 12.4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></g></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></g></svg>',
    web: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M3.4 12h17.2" stroke="currentColor" stroke-width="1.9"/><path d="M12 3.4c2.3 2.4 3.5 5.3 3.5 8.6S14.3 18.2 12 20.6c-2.3-2.4-3.5-5.3-3.5-8.6S9.7 5.8 12 3.4Z" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 16V4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M8 7.5 12 3.5l4 4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 13v6.2a1.3 1.3 0 0 0 1.3 1.3h10.4a1.3 1.3 0 0 0 1.3-1.3V13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 10.8v5.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7.9" r="1.15" fill="currentColor"/></svg>',
    user: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="8.4" r="3.7" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.8 20c.6-3.6 3.6-5.7 7.2-5.7s6.6 2.1 7.2 5.7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5.6" width="18" height="12.8" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.2 7.6 11.1 12.7a1.5 1.5 0 0 0 1.8 0l6.9-5.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9.3" fill="none" stroke="currentColor" stroke-width="1.7"/><g transform="translate(12 12) scale(.56) translate(-12 -12)"><path d="M21.6 3.1 2.9 10.4a.7.7 0 0 0 .05 1.32l4.9 1.75 1.75 4.9a.7.7 0 0 0 1.32.05L21.6 3.1Z" fill="currentColor"/><path d="M21.6 3.1 8.4 13.5l.85 3.4" fill="none" stroke="var(--card)" stroke-width="1.2" stroke-linecap="round"/></g></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9.3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M13.7 21v-8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.6-1.5h1.5V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4V10H8.4v3h2.4v8Z" fill="currentColor"/></svg>',
    facebookGroup: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9.3" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="9.4" cy="10.1" r="2.1" fill="currentColor"/><circle cx="14.9" cy="10.5" r="1.7" fill="currentColor"/><path d="M5.9 16.7c.4-2 1.9-3.1 3.6-3.1s3.2 1.1 3.6 3.1Z" fill="currentColor"/><path d="M13.3 16.7c.3-1.6 1.5-2.5 2.9-2.5 1.4 0 2.5.9 2.8 2.5Z" fill="currentColor"/></svg>',
    update: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M19.6 14.4A8.2 8.2 0 1 1 19.4 8.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M20.6 3.6v5.6h-5.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    android: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 5.2c-3.9 0-7 2.6-7 5.8v6.4a1.4 1.4 0 0 0 1.4 1.4h11.2a1.4 1.4 0 0 0 1.4-1.4V11c0-3.2-3.1-5.8-7-5.8Zm-3.1 3.6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm6.2 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z"/><g stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M8.4 4.6 6.6 2.4M15.6 4.6l1.8-2.2"/></g></svg>',
    star: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 3.4l2.65 5.4 5.95.86-4.3 4.2 1.02 5.94L12 17l-5.32 2.8L7.7 13.86 3.4 9.66l5.95-.86Z" fill="currentColor"/></svg>',
    starBig: '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M12 3.4l2.65 5.4 5.95.86-4.3 4.2 1.02 5.94L12 17l-5.32 2.8L7.7 13.86 3.4 9.66l5.95-.86Z" fill="currentColor"/></svg>'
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
    var sw = document.getElementById('dw-theme-sw');
    if (sw) paintSwitch(sw, t === 'dark');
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
  var speakTries = 0;
  function speakFailed(text, want) {
    /* on ne cache jamais le haut-parleur : on le dit, une fois, en petit.
       Deux tentatives au maximum : sans voix installee, on ne boucle pas. */
    note('الصوت غير متاح الآن: ' + speakDiag());
    if (speakTries >= 2) return;
    speakTries++;
    setTimeout(function () {
      try {
        var ok = !window.RaidaTTS || typeof window.RaidaTTS.ready !== 'function' || window.RaidaTTS.ready();
        if (ok) window.RAIDA_SPEAK(text, want);
      } catch (e) { }
    }, 900);
  }
  /* un seul chemin pour couper le son : le pont natif d'abord, puis le web */
  var speaking = { on: false, text: '', timer: 0 };
  function clearSpeakingMark() {
    speaking.on = false;
    speaking.text = '';
    if (speaking.timer) { clearTimeout(speaking.timer); speaking.timer = 0; }
    Array.prototype.forEach.call(document.querySelectorAll('.q-say.on, .say.on'), function (n) {
      n.classList.remove('on');
    });
  }
  window.RAIDA_STOP_SPEAK = function () {
    var b = bridge();
    if (b) {
      ['stop', 'stopSpeaking', 'stopSpeak', 'shutdown'].forEach(function (m) {
        try { if (typeof b[m] === 'function') b[m](); } catch (e) { }
      });
    }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { }
    clearSpeakingMark();
  };
  window.RAIDA_IS_SPEAKING = function () { return speaking.on; };

  window.RAIDA_SPEAK = function (text, lang) {
    if (!text) return;
    var want = (lang || 'ar').slice(0, 2).toLowerCase();
    /* meme bouton touche deux fois : on arrete */
    if (speaking.on && speaking.text === text) { window.RAIDA_STOP_SPEAK(); return; }
    /* une seule phrase a la fois */
    window.RAIDA_STOP_SPEAK();
    speaking.on = true;
    speaking.text = text;
    speaking.timer = setTimeout(clearSpeakingMark, Math.min(180000, 1200 + text.length * 110));
    var b = bridge();
    if (b) {
      /* le pont natif normalise lui-meme la langue : on lui donne le tag de base */
      try {
        var r = b.speak(text, want);
        if (r !== false) { speakTries = 0; return; }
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
      if (v) speakTries = 0; else speakFailed(text, want);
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
    if (!n) {
      n = document.createElement('div');
      n.id = 'speak-note';
      n.className = 'speak-note';
      n.setAttribute('role', 'status');
      document.body.appendChild(n);
    }
    n.textContent = msg;
    setTimeout(function () { if (n.textContent === msg) n.textContent = ''; }, 5000);
  }

  /* ---------- best scores ---------- */
  function bestKey(sid, mid) { return 'raida.best.' + sid + '.' + mid; }
  function best(sid, mid) { var v = store(bestKey(sid, mid)); return v == null ? null : parseFloat(v); }

  /* ---------- mise a jour de l'application Android ----------
     La coquille native expose window.RaidaVersion ; sur le site elle
     n'existe pas : pas de bouton de mise a jour, et l'icone de
     telechargement de l'APK reste visible.                              */
  var UPDATE_URL = 'https://rahsouf33-arch.github.io/raida/version.json';
  var UPDATE = { checked: false, latest: null, pending: false };
  /* sur le site il n'y a pas de coquille native : la version se lit dans
     version.json, et « تحقق من التحديث » interroge vraiment le réseau. */
  var SITE = { ver: '', code: 0, busy: false };
  function siteVersionUrl() {
    return UPDATE_URL + (UPDATE_URL.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now();
  }
  function siteVersionJson() {
    if (!window.fetch) return Promise.reject(new Error('no fetch'));
    return fetch(siteVersionUrl(), { cache: 'no-store', credentials: 'same-origin' })
      .then(function (r) { if (!r || !r.ok) throw new Error('http ' + (r && r.status)); return r.json(); });
  }
  function siteChipPaint() {
    var c = document.getElementById('dw-version');
    if (c) c.textContent = versionChip();
  }
  function siteLoadVersion() {
    if (window.RaidaVersion) return;
    siteVersionJson().then(function (d) {
      if (!d || !d.versionName) return;
      SITE.ver = String(d.versionName);
      SITE.code = parseInt(d.versionCode, 10) || 0;
      siteChipPaint();
    }).catch(function () { });
  }
  function updateBusy(on) {
    var b = document.getElementById('update-btn');
    if (!b) return;
    b.disabled = !!on;
    b.style.opacity = on ? '.55' : '';
  }
  /* message court, en bas : jamais ouvert tout seul */
  function updateAsk(msg) {
    var old = document.getElementById('update-ask');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = el('div', 'bar');
    box.id = 'update-ask';
    box.style.cssText = 'flex-direction:column;align-items:stretch;gap:8px';
    var p = el('div', null, msg);
    p.style.cssText = 'font-weight:800;font-size:.95rem;text-align:center;padding:0 4px';
    box.appendChild(p);
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 5000);
  }
  function openApk(url) {
    var u = url || APK_URL;
    if (window.RaidaVersion && window.RaidaVersion.openUrl) {
      try { window.RaidaVersion.openUrl(u); return; } catch (e) { }
    }
    window.open(u, '_blank');
  }
  /* la fenetre de mise a jour : seulement quand on touche la ligne du menu */
  function updateModal(d) {
    var old = document.getElementById('update-modal');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var ov = el('div');
    ov.id = 'update-modal';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:130;display:flex;' +
      'align-items:center;justify-content:center;padding:22px';
    var box = el('div');
    box.style.cssText = 'background:var(--card);color:var(--ink);border-radius:20px;padding:18px 16px 14px;' +
      'max-width:320px;width:100%;box-shadow:var(--shadow-lg);text-align:center';
    var t = el('div', null, 'كاينة نسخة جديدة ' + (d.versionName || ''));
    t.style.cssText = 'font-weight:900;font-size:1.05rem;margin-bottom:6px';
    box.appendChild(t);
    var sub = el('div', null, 'حمّل التحديث باش تخدم بأحدث نسخة.');
    sub.style.cssText = 'font-size:.9rem;color:var(--muted);line-height:1.6;margin-bottom:14px';
    box.appendChild(sub);
    var go = el('button', 'primary', 'تحميل تحديث التطبيق');
    go.type = 'button';
    go.style.cssText = 'display:block;width:100%;padding:13px;border:0;border-radius:14px;' +
      'background:var(--navy);color:#fff;font:inherit;font-weight:900;font-size:.98rem;cursor:pointer';
    go.onclick = function () { close(); openApk(d.apk); };
    box.appendChild(go);
    var no = el('button', 'ghost', 'غلق');
    no.type = 'button';
    no.style.cssText = 'display:block;width:100%;margin-top:8px;padding:12px;border-radius:14px;' +
      'border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;' +
      'font-weight:800;font-size:.95rem;cursor:pointer';
    no.onclick = close;
    box.appendChild(no);
    ov.appendChild(box);
    function close() {
      document.removeEventListener('keydown', onKey);
      if (ov.parentNode) ov.parentNode.removeChild(ov);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    ov.onclick = function (e) { if (e.target === ov) close(); };
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov);
  }
  function latestMsg() {
    var vn = '';
    try { vn = window.RaidaVersion.versionName(); } catch (e) { vn = ''; }
    updateAsk('عندك آخر نسخة' + (vn ? ' (' + vn + ')' : '') + '.');
  }
  /* resultat du controle : on ne fait rien tant que la ligne n'a pas ete touchee */
  window.__raidaUpdate = function (d) {
    updateBusy(false);
    DRAWER.busy = false;
    var R = window.RaidaVersion;
    var st = document.getElementById('dw-update-status');
    var dot = document.getElementById('dw-update-dot');
    var pend = UPDATE.pending;
    UPDATE.pending = false;
    if (!R || !d || d.versionCode == null) {
      UPDATE.checked = true;
      UPDATE.latest = null;
      if (st) st.textContent = 'ما قدرناش نتحققو';
      if (dot) dot.style.display = 'none';
      if (pend) updateAsk('ما قدرتش نتأكد من التحديث. تحقّق من الأنترنت.');
      return;
    }
    var cur = 0;
    try { cur = parseInt(R.versionCode(), 10) || 0; } catch (e) { cur = 0; }
    if ((parseInt(d.versionCode, 10) || 0) > cur) {
      UPDATE.checked = true;
      UPDATE.latest = d;
      if (st) st.textContent = 'كاينة نسخة جديدة ' + (d.versionName || '');
      if (dot) dot.style.display = 'block';
      if (pend) updateModal(d);
      return;
    }
    UPDATE.checked = true;
    UPDATE.latest = null;
    if (st) st.textContent = 'عندك آخر نسخة';
    if (dot) dot.style.display = 'none';
    if (pend) latestMsg();
  };

  /* ---------- menu lateral (drawer) ----------
     Une seule feuille, en CSS inline, pour le site et l'application.      */
  var SITE_URL = 'https://rahsouf33-arch.github.io/raida/';
  var APK_URL = 'https://rahsouf33-arch.github.io/raida/raida.apk';
  var TG_URL = 'https://t.me/raidamaroc';
  /* le bot : le رأي يوصل ليه مباشرة، ماشي للإيميل وماشي للقناة */
  var BOT_URL = 'https://t.me/Riadamaroc_bot';
  /* الواجهة اللي كتصيفط التقييم للبوت مباشرة (المفتاح مخزن عندها، ماشي هنا) */
  var RATE_URL = 'https://raida-rating.rahsouf-raida.workers.dev/rate';
  var FB_PAGE_URL = 'https://www.facebook.com/share/1AYC5WKdX4/';
  var FB_GROUP_URL = 'https://www.facebook.com/share/g/1KNFk99Que/';
  var MAIL_TO = 'mailto:rahsouf33@gmail.com';
  var REPO_URL = 'https://github.com/rahsouf33-arch/raida';
  var DRAWER = { panel: null, overlay: null, open: false, pushed: false, busy: false };

  function versionChip() {
    if (window.RaidaVersion) {
      try { return 'v' + window.RaidaVersion.versionName(); } catch (e) { return 'v'; }
    }
    if (SITE.ver) return 'v' + SITE.ver;
    return 'الموقع';
  }

  function dwSection(txt) {
    var h = el('div', null, txt);
    h.style.cssText = 'font-size:12px;color:var(--muted);font-weight:800;margin:16px 2px 6px';
    return h;
  }

  function dwRow(o) {
    var row = el(o.href ? 'a' : 'button', 'dw-row');
    if (o.href) {
      row.href = o.href;
      if (o.download) row.setAttribute('download', '');
      if (o.blank) { row.target = '_blank'; row.rel = 'noopener'; }
    } else { row.type = 'button'; }
    row.style.cssText = 'display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:10px 2px;' +
      'background:transparent;border:0;border-bottom:1px solid var(--line);color:var(--ink);font:inherit;' +
      'text-align:right;text-decoration:none;cursor:pointer;box-sizing:border-box';
    var ic = el('span');
    ic.style.cssText = 'display:grid;place-items:center;width:24px;height:24px;flex:0 0 24px;color:var(--accent)';
    ic.innerHTML = ICONS[o.icon] || '';
    row.appendChild(ic);
    var box = el('span');
    box.style.cssText = 'flex:1;min-width:0;display:flex;flex-direction:column;gap:2px';
    var lab = el('span', null, o.label);
    lab.style.cssText = 'font-weight:800;font-size:.98rem;line-height:1.3';
    box.appendChild(lab);
    if (o.sub) box.appendChild(o.sub);
    row.appendChild(box);
    if (o.trailing) row.appendChild(o.trailing);
    var ch = el('span', null, '\u2039');
    ch.style.cssText = 'color:var(--muted);font-size:1.15rem;line-height:1;flex:0 0 auto';
    row.appendChild(ch);
    if (o.onclick) row.onclick = o.onclick;
    return row;
  }

  function copyText(t) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t); return; }
    } catch (e) { }
    try {
      var ta = document.createElement('textarea');
      ta.value = t;
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { }
  }

  function shareApp() {
    var url = SITE_URL;
    var msg = '\u062a\u0645\u0627\u0631\u064a\u0646 \u0648\u0646\u0645\u0627\u0630\u062c \u0631\u0648\u0627\u0626\u0632 \u0644\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062b\u0627\u0646\u064a \u0627\u0628\u062a\u062f\u0627\u0626\u064a';
    if (window.RaidaShare && window.RaidaShare.share) {
      try { window.RaidaShare.share('\u0627\u0644\u0645\u062f\u0631\u0633\u0629 \u0627\u0644\u0631\u0627\u0626\u062f\u0629\n' + msg + '\n' + url); return; } catch (e) { }
    }
    if (navigator.share) {
      try {
        navigator.share({ title: 'المدرسة الرائدة', text: 'تمارين ونماذج روائز للمستوى الثاني ابتدائي', url: url }).catch(function () { });
        return;
      } catch (e) { }
    }
    copyText(url);
    updateAsk('تنسخ الرابط');
  }

  function aboutSheet() {
    var ov = el('div');
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:110;display:grid;place-items:center;padding:20px';
    var box = el('div');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'عن المشروع');
    box.style.cssText = 'background:var(--card);color:var(--ink);border-radius:20px;border:2px solid var(--line);' +
      'padding:18px 16px;max-width:320px;width:100%;box-shadow:var(--shadow-lg);text-align:center';
    var h = el('div', null, 'عن المشروع');
    h.style.cssText = 'font-weight:900;font-size:1.05rem;margin-bottom:10px';
    box.appendChild(h);
    var l1 = el('div', null, 'غير ربحي · بلا إعلانات · بلا حسابات ولا تتبع');
    l1.style.cssText = 'font-size:.85rem;color:var(--muted);line-height:1.8';
    box.appendChild(l1);
    if (window.RaidaVersion) {
      var l2 = el('div', null, 'النسخة ' + versionChip());
      l2.style.cssText = 'font-size:.85rem;color:var(--muted);margin-top:2px';
      box.appendChild(l2);
    }
    var gh = el('a', null, 'الكود على GitHub');
    gh.href = REPO_URL;
    gh.target = '_blank';
    gh.rel = 'noopener';
    gh.style.cssText = 'display:inline-block;margin-top:12px;color:var(--accent);font-weight:800;text-decoration:none;font-size:.92rem';
    box.appendChild(gh);
    var line = el('div', null, 'رائدة — المستوى الثاني ابتدائي');
    line.style.cssText = 'font-size:.75rem;color:var(--muted);margin-top:14px;padding-top:10px;border-top:1px solid var(--line)';
    box.appendChild(line);
    var ok = el('button', null, 'حسناً');
    ok.type = 'button';
    ok.style.cssText = 'margin-top:14px;min-height:44px;width:100%;border-radius:14px;border:2px solid rgba(128,128,128,.45);' +
      'background:var(--card);color:var(--ink);font:inherit;font-weight:800;cursor:pointer';
    box.appendChild(ok);
    ov.appendChild(box);
    document.body.appendChild(ov);
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); }
    ok.onclick = close;
    ov.onclick = function (e) { if (e.target === ov) close(); };
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { document.removeEventListener('keydown', esc); close(); }
    });
    box.setAttribute('tabindex', '-1');
    box.style.outline = 'none';
    box.focus();
  }

  /* ---------- rate the app ---------- */
  function ratingSheet() {
    var ov = el('div');
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:110;display:grid;place-items:center;padding:18px';
    var box = el('div');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'قيّم رائدة');
    box.style.cssText = 'background:var(--card);color:var(--ink);border-radius:20px;border:2px solid var(--line);' +
      'padding:16px 14px 14px;max-width:320px;width:100%;box-shadow:var(--shadow-lg);text-align:center';
    var h = el('div', null, 'قيّم رَائِدَة');
    h.style.cssText = 'font-weight:900;font-size:1.1rem';
    box.appendChild(h);
    var sub = el('div', null, 'خَمْسُ نُجُوم، وَكُلُّ كَلِمَةٍ تَسْمَعُهَا رَائِدَة');
    sub.style.cssText = 'font-size:.8rem;color:var(--muted);margin-top:5px;line-height:1.7';
    box.appendChild(sub);

    var row = el('div');
    row.style.cssText = 'display:flex;justify-content:center;gap:6px;margin:12px 0 2px;direction:ltr';
    var stars = [], chosen = 0;
    function paint() {
      stars.forEach(function (b, k) { b.style.color = (k < chosen) ? 'var(--accent)' : 'rgba(128,128,128,.4)'; });
    }
    for (var i = 1; i <= 5; i++) {
      (function (i) {
        var b = el('button');
        b.type = 'button';
        b.setAttribute('aria-label', i + ' من 5');
        b.setAttribute('data-star', String(i));
        b.style.cssText = 'background:transparent;border:0;padding:1px;cursor:pointer;line-height:0';
        b.innerHTML = ICONS.starBig;
        b.onclick = function () { chosen = i; paint(); };
        stars.push(b); row.appendChild(b);
      })(i);
    }
    paint();
    box.appendChild(row);

    var ta = el('textarea');
    ta.rows = 3;
    ta.placeholder = 'شنو نقدر نصلح؟ (اختياري)';
    ta.style.cssText = 'width:100%;box-sizing:border-box;margin-top:10px;padding:10px 12px;border-radius:14px;' +
      'border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:.92rem;' +
      'line-height:1.7;resize:none;text-align:right';
    box.appendChild(ta);

    var send = el('button', null, 'صيفط الرأي');
    send.type = 'button';
    send.style.cssText = 'margin-top:12px;min-height:48px;width:100%;border-radius:14px;border:0;' +
      'background:var(--accent);color:#fff;font:inherit;font-weight:900;font-size:1rem;cursor:pointer';
    box.appendChild(send);

    var tg = el('button', null, 'قناة تلغرام');
    tg.type = 'button';
    tg.style.cssText = 'margin-top:8px;min-height:42px;width:100%;border-radius:14px;border:0;' +
      'background:transparent;color:var(--accent);font:inherit;font-weight:800;font-size:.9rem;cursor:pointer';
    box.appendChild(tg);

    function open(url) {
      if (window.RaidaVersion && window.RaidaVersion.openUrl) {
        try { window.RaidaVersion.openUrl(url); return; } catch (e) { }
      }
      window.location.href = url;
    }
    function thanks(direct) {
      box.innerHTML = '';
      var t = el('div', null, 'شكراً');
      t.style.cssText = 'font-weight:900;font-size:1.3rem;margin:6px 0 6px';
      box.appendChild(t);
      var l = el('div', null, direct
        ? 'رَأْيُكَ وَصَلَ. شُكْرًا، وَسَنُصْلِحُ مَا نَقْدِرُ عَلَيْهِ.'
        : 'رَأْيُكَ مَكْتُوبٌ فِي تِلْغْرَام. صَيِّفْطُو (Send) وَيَصِلُنَا.');
      l.style.cssText = 'font-size:.85rem;color:var(--muted);line-height:1.8';
      box.appendChild(l);
      var ok = el('button', null, 'حسناً');
      ok.type = 'button';
      ok.style.cssText = 'margin-top:14px;min-height:44px;width:100%;border-radius:14px;border:2px solid rgba(128,128,128,.45);' +
        'background:var(--card);color:var(--ink);font:inherit;font-weight:800;cursor:pointer';
      ok.onclick = close;
      box.appendChild(ok);
      store('raida.rated', '1');
    }
    send.onclick = function () {
      if (!chosen) { sub.textContent = 'اِخْتَرْ عَدَدَ النُّجُومِ أَوَّلًا'; sub.style.color = 'var(--accent)'; return; }
      var txt = ta.value.trim();
      var ver = '';
      if (window.RaidaVersion) { try { ver = window.RaidaVersion.versionName(); } catch (e) { ver = ''; } }
      if (!ver && SITE.ver) ver = SITE.ver;
      var lines = ['تقييم: ' + chosen + ' من 5'];
      if (txt) lines.push('الرأي: ' + txt);
      if (ver) lines.push('(النسخة ' + ver + ')');
      var link = BOT_URL + '?text=' + encodeURIComponent(lines.join('\n'));
      /* أولا: إرسال مباشر. إلا ما كانش (بلا أنترنت، ولا التطبيق بلا إذن
         الأنترنت) كنحلو محادثة البوت بالنص واجد، حتى ما يضيعش الرأي. */
      send.disabled = true;
      var done = function (ok) {
        send.disabled = false;
        if (!ok) open(link);
        thanks(ok);
      };
      /* dans l'application (pont natif) on ne fait aucun appel réseau :
         le رأي part par le lien du bot, comme prévu. Sur le site, on poste. */
      if (window.RaidaVersion || !window.fetch) { done(false); return; }
      fetch(RATE_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ stars: chosen, text: txt, version: ver })
      }).then(function (r) { done(!!r && r.ok); }).catch(function () { done(false); });
    };
    tg.onclick = function () { open(TG_URL); close(); };

    ov.appendChild(box);
    document.body.appendChild(ov);
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); }
    ov.onclick = function (e) { if (e.target === ov) close(); };
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { document.removeEventListener('keydown', esc); close(); }
    });
  }

  /* site : vrai aller-retour réseau, et un résultat clair */
  function siteUpdateCheck() {
    if (SITE.busy) return;
    SITE.busy = true;
    closeDrawer();
    var st = document.getElementById('dw-update-status');
    if (st) st.textContent = 'كنتحقق...';
    updateAsk('كنتحقق من التحديث...');
    siteVersionJson().then(function (d) {
      SITE.busy = false;
      var latest = parseInt(d && d.versionCode, 10) || 0;
      var name = (d && d.versionName) || '';
      if (!latest) throw new Error('bad version');
      if (!SITE.code) { SITE.code = latest; SITE.ver = name; }
      siteChipPaint();
      var dot = document.getElementById('dw-update-dot');
      var st2 = document.getElementById('dw-update-status');
      if (latest > SITE.code) {
        if (st2) st2.textContent = 'كاينة نسخة جديدة ' + name;
        if (dot) dot.style.display = 'block';
        updateAsk('كاينة نسخة جديدة ' + name + ' — أعد تحميل الصفحة');
        return;
      }
      if (st2) st2.textContent = 'السيت محدّث · ' + name;
      if (dot) dot.style.display = 'none';
      updateAsk('السيت محدّث، آخر نسخة ' + name + '.');
    }).catch(function () {
      SITE.busy = false;
      var st3 = document.getElementById('dw-update-status');
      if (st3) st3.textContent = 'ما قدرناش نتحققو';
      var dot2 = document.getElementById('dw-update-dot');
      if (dot2) dot2.style.display = 'none';
      updateAsk('ما قدرتش نتأكد من التحديث. تحقّق من الأنترنت.');
    });
  }

  function runUpdateCheck() {
    var R = window.RaidaVersion;
    if (!R) { siteUpdateCheck(); return; }
    if (DRAWER.busy) return;
    closeDrawer();
    /* un resultat deja connu : on repond tout de suite, sans attendre le reseau */
    if (UPDATE.checked && UPDATE.latest) { updateModal(UPDATE.latest); return; }
    if (UPDATE.checked && !UPDATE.latest) latestMsg();
    DRAWER.busy = true;
    UPDATE.pending = true;
    var st = document.getElementById('dw-update-status');
    if (st) st.textContent = 'كنتحقق...';
    setTimeout(function () { if (DRAWER.busy) { DRAWER.busy = false; window.__raidaUpdate(null); } }, 20000);
    try { R.checkUpdate(UPDATE_URL); }
    catch (e) { DRAWER.busy = false; window.__raidaUpdate(null); }
  }

  function ensureDrawer() {
    if (DRAWER.panel) return DRAWER;
    var ov = el('div', 'dw-overlay');
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.4);opacity:0;transition:opacity 220ms ease-out;' +
      'display:none;z-index:100';
    ov.onclick = function () { closeDrawer(); };
    var p = el('aside', 'dw-panel');
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-label', 'القائمة');
    p.tabIndex = -1;
    p.style.cssText = 'position:fixed;top:0;right:0;bottom:0;width:min(84vw,320px);max-width:320px;' +
      'background:var(--card);color:var(--ink);z-index:101;transform:translateX(100%);' +
      'transition:transform 220ms ease-out;display:flex;flex-direction:column;overflow:hidden;' +
      'box-shadow:-8px 0 28px rgba(0,0,0,.18);outline:none';
    document.body.appendChild(ov);
    document.body.appendChild(p);
    DRAWER.overlay = ov;
    DRAWER.panel = p;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && DRAWER.open) closeDrawer();
    });
    window.addEventListener('popstate', function () {
      if (DRAWER.open) closeDrawer(true);
    });
    /* glissement vers la droite pour fermer */
    var sx = 0, sy = 0, moving = false;
    p.addEventListener('touchstart', function (e) {
      if (!e.touches.length) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      moving = true;
    }, { passive: true });
    p.addEventListener('touchmove', function (e) {
      if (!moving || !e.touches.length) return;
      var dx = e.touches[0].clientX - sx;
      var dy = Math.abs(e.touches[0].clientY - sy);
      if (dx > 60 && dy < 50) { moving = false; closeDrawer(); }
    }, { passive: true });
    p.addEventListener('touchend', function () { moving = false; }, { passive: true });
    return DRAWER;
  }

  function renderDrawer() {
    var p = DRAWER.panel;
    p.innerHTML = '';

    var head = el('div');
    head.style.cssText = 'display:flex;align-items:center;gap:12px;padding:16px 16px 12px;border-bottom:1px solid var(--line)';
    var img = el('img');
    img.src = 'icon-192.png';
    img.alt = '';
    img.style.cssText = 'width:40px;height:40px;border-radius:12px;flex:0 0 40px;background:var(--bg)';
    head.appendChild(img);
    var tt = el('div');
    tt.style.cssText = 'flex:1;min-width:0';
    var t1 = el('div', null, 'المدرسة الرائدة');
    t1.style.cssText = 'font-weight:900;font-size:1rem;line-height:1.25';
    var t2 = el('div', null, 'المستوى الثاني ابتدائي');
    t2.style.cssText = 'font-size:.8rem;color:var(--muted)';
    tt.appendChild(t1);
    tt.appendChild(t2);
    head.appendChild(tt);
    var chip = el('span', null, versionChip());
    chip.id = 'dw-version';
    chip.style.cssText = 'font-size:.72rem;font-weight:800;color:var(--accent);background:rgba(128,128,128,.16);' +
      'border-radius:999px;padding:3px 8px;white-space:nowrap;flex:0 0 auto';
    head.appendChild(chip);
    p.appendChild(head);

    var body = el('div');
    body.style.cssText = 'flex:1;overflow-y:auto;padding:0 16px 10px;-webkit-overflow-scrolling:touch';
    p.appendChild(body);

    body.appendChild(dwSection('التطبيق'));
    if (window.RaidaVersion) {
      var st = el('span', null, 'اضغط للتحقق');
      st.id = 'dw-update-status';
      st.style.cssText = 'font-size:.78rem;color:var(--muted);font-weight:600';
      var dot = el('span');
      dot.id = 'dw-update-dot';
      dot.style.cssText = 'display:none;width:9px;height:9px;border-radius:50%;background:var(--accent);flex:0 0 9px';
      var urow = dwRow({ icon: 'update', label: 'تحديث التطبيق', sub: st, trailing: dot, onclick: runUpdateCheck });
      urow.id = 'dw-update-row';
      body.appendChild(urow);
    } else {
      body.appendChild(dwRow({ icon: 'android', label: 'تحميل التطبيق — أندرويد', href: APK_URL, download: true }));
      var sst = el('span', null, 'اضغط للتحقق');
      sst.id = 'dw-update-status';
      sst.style.cssText = 'font-size:.78rem;color:var(--muted);font-weight:600';
      var sdot = el('span');
      sdot.id = 'dw-update-dot';
      sdot.style.cssText = 'display:none;width:9px;height:9px;border-radius:50%;background:var(--accent);flex:0 0 9px';
      body.appendChild(dwRow({ icon: 'update', label: 'تحقق من التحديث', sub: sst, trailing: sdot, onclick: runUpdateCheck }));
    }

    body.appendChild(dwSection('تواصل'));
    body.appendChild(dwRow({ icon: 'telegram', label: 'قناة تلغرام', href: TG_URL, blank: true }));
    body.appendChild(dwRow({ icon: 'facebook', label: 'صفحة فيسبوك', href: FB_PAGE_URL, blank: true }));
    body.appendChild(dwRow({ icon: 'facebookGroup', label: 'غروب فيسبوك', href: FB_GROUP_URL, blank: true }));
    body.appendChild(dwRow({ icon: 'mail', label: 'تواصل معنا', href: MAIL_TO }));
    body.appendChild(dwRow({ icon: 'share', label: 'شارك التطبيق', onclick: shareApp }));
    body.appendChild(dwRow({
      icon: 'star',
      label: store('raida.rated') === '1' ? 'شكراً على رأيك' : 'قيّم التطبيق',
      onclick: function () { closeDrawer(); ratingSheet(); }
    }));
    body.appendChild(dwRow({ icon: 'web', label: 'نسخة الويب', onclick: function () {
      if (window.RaidaVersion && window.RaidaVersion.openUrl) { try { window.RaidaVersion.openUrl(SITE_URL); return; } catch (e) { } }
      window.open(SITE_URL, '_blank');
    } }));

    body.appendChild(dwSection('إعدادات'));
    var sw = el('span');
    sw.id = 'dw-theme-sw';
    sw.style.cssText = 'position:relative;width:44px;height:26px;border-radius:999px;flex:0 0 44px;transition:background 160ms ease-out';
    var knob = el('span');
    knob.style.cssText = 'position:absolute;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;' +
      'box-shadow:0 1px 3px rgba(0,0,0,.3);transition:inset-inline-start 160ms ease-out';
    sw.appendChild(knob);
    paintSwitch(sw, document.documentElement.getAttribute('data-theme') === 'dark');
    var themeRow = dwRow({
      icon: 'moon', label: 'الوضع الليلي', trailing: sw,
      onclick: function () {
        toggleTheme();
        paintSwitch(sw, document.documentElement.getAttribute('data-theme') === 'dark');
      }
    });
    themeRow.id = 'dw-theme-row';
    body.appendChild(themeRow);
    body.appendChild(dwRow({
      icon: 'user', label: 'بدّل الاسم',
      onclick: function () { closeDrawer(); S.editName = true; route(); }
    }));

    var foot = el('div');
    foot.style.cssText = 'border-top:1px solid var(--line);padding:2px 16px 14px;background:var(--card)';
    foot.appendChild(dwRow({ icon: 'info', label: 'عن المشروع', onclick: aboutSheet }));
    var muted = el('div', null, 'رائدة — المستوى الثاني ابتدائي');
    muted.style.cssText = 'font-size:.75rem;color:var(--muted);text-align:center;padding:10px 0 2px';
    foot.appendChild(muted);
    p.appendChild(foot);
  }

  function paintSwitch(sw, on) {
    if (!sw) return;
    sw.style.background = on ? 'var(--accent)' : 'var(--line)';
    var k = sw.firstChild;
    if (k) k.style.insetInlineStart = on ? '21px' : '3px';
  }

  function openDrawer() {
    var d = ensureDrawer();
    renderDrawer();
    d.overlay.style.display = 'block';
    requestAnimationFrame(function () {
      d.overlay.style.opacity = '1';
      d.panel.style.transform = 'translateX(0)';
    });
    d.open = true;
    document.body.style.overflow = 'hidden';
    try { history.pushState({ raidaDrawer: 1 }, ''); d.pushed = true; } catch (e) { d.pushed = false; }
    d.panel.focus();
  }

  function closeDrawer(fromPop) {
    var d = DRAWER;
    if (!d || !d.open) return;
    d.open = false;
    d.overlay.style.opacity = '0';
    d.panel.style.transform = 'translateX(100%)';
    setTimeout(function () { if (!d.open) d.overlay.style.display = 'none'; }, 220);
    document.body.style.overflow = '';
    if (d.pushed && !fromPop) { d.pushed = false; try { history.back(); } catch (e) { } }
    else { d.pushed = false; }
    var mb = document.getElementById('menu-btn');
    if (mb) mb.focus();
  }

  /* ---------- header ---------- */
  var LVL_LABEL = 'المستوى الثاني ابتدائي';
  function header(opts) {
    opts = opts || {};
    var top = el('div', 'top');
    var mb = el('button', 'icon-btn menu-btn');
    mb.id = 'menu-btn';
    mb.type = 'button';
    mb.setAttribute('aria-label', 'القائمة');
    mb.title = 'القائمة';
    mb.innerHTML = ICONS.menu;
    mb.onclick = function () { openDrawer(); };
    top.appendChild(mb);
    if (opts.back) {
      var b = el('button', 'back-btn', '→ رجوع');
      b.type = 'button';
      b.onclick = function () { location.hash = opts.back; };
      top.appendChild(b);
    }
    if (opts.home) {
      var hb = el('button', 'back-btn home-btn', '⌂ الرئيسية');
      hb.type = 'button';
      hb.onclick = function () { location.hash = '#/'; };
      top.appendChild(hb);
    }
    var prog = el('div', 'prog');
    prog.appendChild(el('b', null, 'المدرسة الرائدة'));
    prog.appendChild(el('span', null, LVL_LABEL));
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
    if (opts.strip) {
      opts.strip.classList.add('top-strip');
      top.appendChild(opts.strip);
    }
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
    { n: 1, level: 2, name: 'المرحلة الأولى', sub: 'نماذج جاهزة · خمس مواد', live: true },
    { n: 2, level: 2, name: 'المرحلة الثانية', sub: 'اللغة العربية · الرياضيات · النشاط العلمي · الفرنسية', live: true },
    { n: 6, level: 3, name: 'المرحلة الأولى', sub: 'قريبا', live: false },
    { n: 7, level: 3, name: 'المرحلة الثانية', sub: 'اللغة الفرنسية · اللغة العربية · الرياضيات', live: true, dataKey: 'stage3' },
    { n: 8, level: 3, name: 'المرحلة الثالثة', sub: 'قريبا', live: false },
    { n: 9, level: 3, name: 'المرحلة الرابعة', sub: 'قريبا', live: false },
    { n: 10, level: 3, name: 'المرحلة الخامسة', sub: 'قريبا', live: false },
    { n: 4, level: 2, name: 'المرحلة الرابعة', sub: 'قريبا', live: false },
    { n: 5, level: 2, name: 'المرحلة الثالثة', sub: 'قريبا', live: false }
  ];

  /* six levels ; each level lists its periods (STAGES) in display order */
  var LEVELS = [
    { n: 1, name: 'المستوى الأول', sub: 'قريبا', live: false, stages: [] },
    { n: 2, name: 'المستوى الثاني', sub: 'خمس مواد · المراحل من الأولى إلى الرابعة', live: true, stages: [1, 2, 5, 4] },
    { n: 3, name: 'المستوى الثالث', sub: 'المرحلة الثانية مفتوحة · أربع مواد جاهزة', live: true, stages: [6, 7, 8, 9, 10] },
    { n: 4, name: 'المستوى الرابع', sub: 'قريبا', live: false, stages: [] },
    { n: 5, name: 'المستوى الخامس', sub: 'قريبا', live: false, stages: [] },
    { n: 6, name: 'المستوى السادس', sub: 'قريبا', live: false, stages: [] }
  ];

  function stageMeta(n) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].n === n) return STAGES[i];
    return null;
  }
  function levelOf(n) {
    var st = stageMeta(n);
    return st ? st.level : 2;
  }
  function levelMeta(L) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].n === L) return LEVELS[i];
    return null;
  }
  function levelLabel(n) {
    return levelOf(n) === 3 ? 'المستوى الثالث ابتدائي' : 'المستوى الثاني ابتدائي';
  }

  function viewHome() {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    LVL_LABEL = 'ستة مستويات';
    S.view = 'home';
    app.classList.remove('fr');
    app.classList.remove('embed-model');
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
    mimg.alt = 'المملكة المغربية · وزارة التربية الوطنية والتعليم الأولي والرياضة';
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
    lvl.innerHTML = 'ابتدائي';
    hero.appendChild(lvl);
    hero.appendChild(el('p', null, 'اختر المستوى، ثم المرحلة، ثم المادة.'));
    app.appendChild(hero);
    if (!store('raida.name') || S.editName) {
      app.classList.add('firstrun');
      app.appendChild(welcomeCard());
    } else {
      app.classList.remove('firstrun');
    }

    LEVELS.forEach(function (lv) {
      var card = el(lv.live ? 'button' : 'div', 'stage ' + (lv.live ? 'on' : 'soon'));
      if (lv.live) card.type = 'button';
      var head = el('div', 'st-head');
      head.appendChild(el('div', 'st-num', String(lv.n)));
      var txt = el('div');
      txt.appendChild(el('div', 'st-title', lv.name));
      txt.appendChild(el('div', 'st-sub', lv.live ? lv.sub : 'ستُضاف نماذج هذا المستوى في تحديث قادم'));
      head.appendChild(txt);
      card.appendChild(head);
      if (lv.live) {
        card.appendChild(el('div', 'go', 'افتح المواد ←'));
        card.onclick = function () { location.hash = '#/lvl/' + lv.n; };
      } else {
        var badge = el('div', 'badge-soon', 'قريبا');
        head.insertBefore(badge, head.firstChild);
        card.appendChild(el('div', 'promise', 'نعمل عليه: نماذج هذا المستوى ستصل في تحديث مجاني، بلا إعلانات وتبقى تعمل بلا إنترنت.'));
      }
      app.appendChild(card);
    });

    /* contact : e-mail et chaine telegram */
    var CONTACT_EMAIL = 'rahsouf33@gmail.com';
    var TELEGRAM_URL = 'https://t.me/raidamaroc';
    var contact = el('div', 'home-contact');
    /* l'adresse n'est pas affichee : un petit bouton la revele */
    var mailBtn = el('button', 'hc-title');
    mailBtn.type = 'button';
    mailBtn.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:6px;width:100%;' +
      'background:transparent;border:0;padding:2px 0;margin:0;font:inherit;font-weight:800;' +
      'font-size:1rem;color:var(--accent);cursor:pointer';
    mailBtn.setAttribute('aria-expanded', 'false');
    mailBtn.innerHTML = ICONS.mail + '<span>تَوَاصَلْ مَعَنَا</span>';
    var cMail = el('a', 'hc-link');
    cMail.href = 'mailto:' + CONTACT_EMAIL;
    cMail.textContent = CONTACT_EMAIL;
    cMail.style.display = 'none';
    cMail.style.fontSize = '.8rem';
    mailBtn.onclick = function () {
      var open = cMail.style.display === 'none';
      cMail.style.display = open ? 'block' : 'none';
      mailBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    contact.appendChild(mailBtn);
    contact.appendChild(cMail);
    var cTg = el('a', 'hc-link');
    cTg.href = TELEGRAM_URL;
    cTg.style.display = 'inline-flex';
    cTg.style.alignItems = 'center';
    cTg.style.justifyContent = 'center';
    cTg.style.gap = '7px';
    cTg.innerHTML = ICONS.telegram + '<span>قَنَاةُ التِّلْغْرَام</span>';
    contact.appendChild(cTg);
    contact.appendChild(el('div', 'hc-nature', 'مَشْرُوعٌ غَيْرُ رِبْحِيّ · بِلَا إِعْلَانَات · بِلَا حِسَابَاتٍ وَلَا تَتَبُّع'));
    contact.appendChild(el('div', 'hc-nature hc-src', 'الْكُودُ مُتَاحٌ عَلَى GitHub: github.com/rahsouf33-arch/raida'));
    app.appendChild(contact);

    /* bloc application : telecharger l'APK / ouvrir le site */
    var appBox = el('div', 'home-contact');
    appBox.appendChild(el('div', 'hc-title', 'التَّطْبِيق'));
    var dlApk = el('a', 'hc-link', '\u2b07\ufe0f تَحْمِيلُ التَّطْبِيق');
    dlApk.href = 'https://rahsouf33-arch.github.io/raida/raida.apk';
    appBox.appendChild(dlApk);
    var goSite = el('a', 'hc-link', '\u279c التَّوَجُّهُ إِلَى الْمَوْقِع');
    goSite.href = 'https://rahsouf33-arch.github.io/raida/';
    appBox.appendChild(goSite);
    app.appendChild(appBox);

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

  /* ---------- subject list (one stage) ---------- */
  /* كل مرحلة كتبيّن على مفتاح ف البيانات: المرحلة 2 ديال المستوى الثالث
     كتقرا stage3، والمراحل اللي قريبا ما عندها حتى مفتاح. */
  function stageKey(n) {
    var st = stageMeta(n);
    if (st && st.dataKey) return st.dataKey;
    if (n === 2) return 'stage2';
    if (n === 3) return 'stage3';
    return 'stage1';
  }
  function stageObj(s, n) {
    var k = stageKey(n);
    if (k === 'stage1') return s;
    return s[k] || null;
  }
  function stageModels(s, n) {
    var k = stageKey(n);
    if (k === 'stage1') return s.models || [];
    return (s[k] && s[k].models) || [];
  }
  function stageNote(s, n) {
    var k = stageKey(n);
    if (k === 'stage1') return s.note || '';
    return (s[k] && s[k].note) || '';
  }
  function sPath(n, sid) { return (!n || n === 1) ? '#/s/' + sid : '#/s' + n + '/' + sid; }

  /* ---------- level screen: the periods of one level ---------- */
  function viewLevel(L) {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    var lv = levelMeta(L);
    if (!lv || !lv.live) { location.hash = '#/'; return; }
    if (lv.stages.length === 1) { location.hash = '#/stage/' + lv.stages[0]; return; }
    LVL_LABEL = L === 3 ? 'المستوى الثالث ابتدائي' : 'المستوى الثاني ابتدائي';
    S.view = 'level';
    S.level = L;
    app.classList.remove('fr');
    app.classList.remove('embed-model');
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-soft');
    app.innerHTML = '';
    header({ back: '#/' });
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, lv.name));
    var lvBadge = el('div', 'level');
    lvBadge.innerHTML = 'ابتدائي';
    hero.appendChild(lvBadge);
    hero.appendChild(el('p', null, 'اختر المرحلة، ثم المادة.'));
    app.appendChild(hero);
    lv.stages.forEach(function (sn, idx) {
      var st = stageMeta(sn);
      if (!st) return;
      var card = el(st.live ? 'button' : 'div', 'stage ' + (st.live ? 'on' : 'soon'));
      if (st.live) card.type = 'button';
      var head = el('div', 'st-head');
      head.appendChild(el('div', 'st-num', String(idx + 1)));
      var txt = el('div');
      txt.appendChild(el('div', 'st-title', st.name));
      txt.appendChild(el('div', 'st-sub', st.live ? st.sub : 'ستُضاف نماذج هذه المرحلة في تحديث قادم'));
      head.appendChild(txt);
      card.appendChild(head);
      if (st.live) {
        card.appendChild(el('div', 'go', 'افتح المواد ←'));
        card.onclick = function () { location.hash = '#/stage/' + st.n; };
      } else {
        var badge = el('div', 'badge-soon', 'قريبا');
        head.insertBefore(badge, head.firstChild);
        card.appendChild(el('div', 'promise', 'نعمل عليها: نماذج هذه المرحلة ستصل في تحديث مجاني، بلا إعلانات وتبقى تعمل بلا إنترنت.'));
      }
      app.appendChild(card);
    });
  }

  function viewStage(n) {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    n = n || 1;
    var meta = stageMeta(n);
    if (!meta) { location.hash = '#/'; return; }
    if (!meta.live) { location.hash = '#/lvl/' + meta.level; return; }
    var lv = levelMeta(meta.level);
    var stageBack = (lv && lv.stages.length === 1) ? '#/' : '#/lvl/' + meta.level;
    LVL_LABEL = levelLabel(n);
    S.view = 'stage';
    S.stage = n;
    app.classList.remove('fr');
    app.classList.remove('embed-model');
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-soft');
    app.innerHTML = '';
    header({ back: stageBack });
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, meta.name));
    var lv2 = el('div', 'level');
    lv2.innerHTML = (meta.level === 3 ? 'المستوى الثالث' : 'المستوى الثاني') + ' <i>ابتدائي</i>';
    hero.appendChild(lv2);
    hero.appendChild(el('p', null, n === 1 ? 'خمس مواد · تصحيح آلي · نقطة على 10'
      : stageKey(n) === 'stage3' ? 'العربية والفرنسية والرياضيات والعلمي · والإسلامية قريبا'
      : 'أربع مواد · تصحيح فوري · نقطة على 10'));
    app.appendChild(hero);
    /* المرحلة الثانية ديال المستوى الثالث: المواد المفتوحة أولا، واللي قريبا من بعدها */
    var stageList = ORDER;
    if (stageKey(n) === 'stage3') {
      stageList = ORDER.slice().sort(function (a, b) {
        var oa = stageModels(DATA[a], n).length ? 0 : 1;
        var ob = stageModels(DATA[b], n).length ? 0 : 1;
        return oa - ob;
      });
    }
    stageList.forEach(function (sid) {
      var s = DATA[sid];
      var list = stageModels(s, n);
      var b = el('button', 'subject' + (list.length ? '' : ' soon'));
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
      if (!list.length) {
        txt.appendChild(el('div', 's-meta', 'ستُضاف نماذج هذه المادة في تحديث قادم'));
        b.appendChild(txt);
        b.appendChild(el('div', 'badge-soon', 'قريبا'));
      } else {
        var metaTxt = (sid === 'math' && n === 2)
          ? (list.length + ' تَمَارِينِ دُرُوسٍ · الْوَحْدَةُ الثَّانِيَة')
          : (list.length === 1 ? 'نموذج واحد' : list.length + ' نماذج') + ' · ' + stageNote(s, n);
        txt.appendChild(el('div', 's-meta', metaTxt));
        b.appendChild(txt);
        b.appendChild(el('div', 'chev', '‹'));
        var bests = list.map(function (m) { return best(sid, m.id); }).filter(function (v) { return v != null; });
        if (bests.length) {
          var mx = Math.max.apply(null, bests);
          var sb = el('div', 's-best', '🏅 ');
          sb.appendChild(num(fmt(mx) + '/10'));
          b.appendChild(sb);
        }
        b.onclick = function () { location.hash = sPath(n, sid); };
      }
      app.appendChild(b);
    });
  }

  /* ---------- subject: model list ---------- */
  function viewSubject(sid) {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    var s = DATA[sid];
    var n = S.stage || 1;
    LVL_LABEL = levelLabel(n);
    var list = stageModels(s, n);
    if (!s) { location.hash = '#/stage/' + n; return; }
    S.view = 'subject';
    S.subject = s;
    app.classList.toggle('fr', s.lang === 'fr');
    app.classList.toggle('sci', sid === 'science');
    app.classList.remove('embed-model');
    app.innerHTML = '';
    header({ back: '#/stage/' + n });
    document.documentElement.style.setProperty('--accent', s.accent);
    document.documentElement.style.setProperty('--accent-soft', s.soft || s.accent + '22');
    var hero = el('div', 'hero');
    hero.appendChild(el('h1', null, s.name));
    hero.appendChild(el('p', null, list.length + ' نماذج · اضغط على نموذج لتبدأ'));
    app.appendChild(hero);

    /* ثلاثة أقسام قابلة للفتح والغلق (بحال الملف المستقل): الملخص · تمارين الدروس · نماذج الروائز */
    var stObj = stageObj(s, n) || {};
    var FOLD = [
      { k: 'sum', label: 'ملخص المرحلة الثانية' },
      { k: 'lessons', label: 'تمارين الدروس' },
      { k: 'exams', label: 'نماذج الروائز' }
    ];
    function secOf(m) {
      if (m.sec) return m.sec;
      if (m.paper) return 'exams';          /* نسخة الورقة ونماذج الروائز */
      if (String(m.num) === '★') return 'sum';
      if (/جامع/.test(m.title || '')) return 'exams';
      return 'lessons';
    }
    function tile(m, i) {
      var card = el('button', 'model-card');
      card.type = 'button';
      card.appendChild(el('div', 'm-num', String(m.num || (i + 1))));
      var txt = el('div');
      txt.appendChild(el('div', 'm-title', m.title));
      txt.appendChild(el('div', 'm-meta', m.subtitle || ''));
      card.appendChild(txt);
      var b = best(sid, m.id);
      if (b != null && !m.nomarks) {
        var mb = el('div', 'm-best', '🏅 ');
        mb.appendChild(num(fmt(b) + '/10'));
        card.appendChild(mb);
      }
      card.onclick = function () { location.hash = sPath(n, sid) + '/m/' + i; };
      return card;
    }
    if (true) {   /* الأقسام القابلة للفتح فكل مادة وكل مستوى */
      S.fold = S.fold || {};
      var rendered = 0;
      FOLD.forEach(function (sec, si) {
        var inside = [];
        list.forEach(function (m, i) { if (secOf(m) === sec.k) inside.push({ m: m, i: i }); });
        if (!inside.length) return;
        var key = sid + '|' + n + '|' + sec.k;
        var open = S.fold[key] === true;   /* مسدود فكل مرة، وكيتحل غير بالضغط */
        rendered++;
        var box = el('div', 'fold' + (open ? ' on' : ''));
        var head = el('button', 'fold-head');
        head.type = 'button';
        var abox = el('span', 'fold-a');
        abox.appendChild(el('span', 'fold-a-i', '▾'));
        head.appendChild(abox);
        head.appendChild(el('span', 'fold-t', sec.label));
        head.appendChild(el('span', 'fold-n', String(inside.length)));
        head.onclick = function () {
          var nowOpen = !box.classList.contains('on');
          box.classList.toggle('on', nowOpen);
          S.fold[key] = nowOpen;
        };
        box.appendChild(head);
        var bodyBox = el('div', 'fold-body');
        inside.forEach(function (it) { bodyBox.appendChild(tile(it.m, it.i)); });
        box.appendChild(bodyBox);
        app.appendChild(box);
      });
    } else {
    var groups = [];
    list.forEach(function (m, i) {
      var g = m.group || 'نماذج';
      if (groups.indexOf(g) < 0) groups.push(g);
    });
    groups.forEach(function (g) {
      app.appendChild(el('div', 'group-title', g));
      list.forEach(function (m, i) {
        if ((m.group || 'نماذج') !== g) return;
        app.appendChild(tile(m, i));
      });
    });
    }
  }

  /* ---------- model runner ---------- */
  function viewModel(sid, mi) {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    var s = DATA[sid];
    var n = S.stage || 1;
    var list = s ? stageModels(s, n) : [];
    LVL_LABEL = levelLabel(n);
    if (!s || !list[mi]) { location.hash = s ? sPath(n, sid) : '#/stage/' + n; return; }
    var m = list[mi];
    /* ورقة جاهزة (نسخة الورقة أو نموذج ملوّن): صفحة مستقلة داخل التطبيق،
       بنقطها وزر طبعها، تماما كما بُنيت.  */
    if (m.paper) { location.href = m.paper; return; }
    S.view = 'model';
    S.subject = s;
    app.classList.toggle('fr', s.lang === 'fr');
    app.classList.toggle('sci', sid === 'science');
    S.model = m;
    app.classList.toggle('embed-model', !!m.embed);
    S.checked = false;
    S.review = false;
    S.live = [];
    S.lastResult = null;
    app.innerHTML = '';
    /* bande des modeles : epinglee avec la barre, un chiffre par modele.
       seulement pour l'arabe : les autres matieres gardent leur ecran. */
    var strip = (sid === 'arabic' || stageKey(n) === 'stage3') ? el('div') : null;
    if (strip) {
    var lastGroup = null;
    list.forEach(function (mm, i) {
      if (lastGroup !== null && mm.group !== lastGroup) strip.appendChild(el('span', 'msep'));
      lastGroup = mm.group;
      var c = el('button', 'mchip' + (i === mi ? ' on' : ''), String(mm.num || (i + 1)));
      c.type = 'button';
      c.title = mm.title || '';
      c.onclick = function () { location.hash = sPath(n, sid) + '/m/' + i; };
      strip.appendChild(c);
    });
    }
    header({ back: sPath(n, sid), home: sid === 'arabic' && stageKey(n) !== 'stage3' });
    if (strip) {
      /* la bande defile avec la page, elle ne reste pas collee en haut */
      strip.classList.add('mstrip');
      app.appendChild(strip);
      var chipOn = strip.querySelector('.mchip.on');
      if (chipOn && chipOn.scrollIntoView) {
        try { chipOn.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { }
      }

    }
    document.documentElement.style.setProperty('--accent', s.accent);
    document.documentElement.style.setProperty('--accent-soft', s.soft || s.accent + '22');

    /* head + progress */
    var fr = s.lang === 'fr';
    window.RAIDA_LANG = fr ? 'fr' : 'ar';
    var head = el('div', 'run-head');
    var top = el('div', 'rh-top');
    var tt = el('div');
    tt.style.flex = '1';
    tt.appendChild(el('div', 'rh-title', m.title));
    tt.appendChild(el('div', 'rh-sub', m.subtitle || s.name));
    top.appendChild(tt);
    if (!m.embed) {
      var pbtn = el('button', 'rh-print', fr ? '🖨️ Imprimer A4' : '🖨️ طبع A4');
      pbtn.type = 'button';
      pbtn.onclick = function () { printModel(sid, mi); };
      top.appendChild(pbtn);
    }
    head.appendChild(top);
    if (m.embed) head.style.display = 'none';
    var prog = el('div', 'progress');
    var fill = el('i');
    prog.appendChild(fill);
    head.appendChild(prog);
    var lab = el('div', 'progress-label', fr ? '0 / 0 questions' : '0 من 0');
    head.appendChild(lab);
    app.appendChild(head);

    var qnum = 0;
    var totalScored = 0;
    m.sections.forEach(function (sec) { sec.blocks.forEach(function (b) { if (isScored(b)) totalScored++; }); });
    if (!totalScored) { prog.style.display = 'none'; lab.style.display = 'none'; }

    var body = el('div');
    app.appendChild(body);
    var steps = [];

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
    /* ---- consigne courte, une par type d'item -------------------------- */
    /* Elle explique quoi faire et comment repondre ; le haut-parleur lit   */
    /* exactement ce texte. Rien ne s'affiche si l'entete le dit deja.      */
    var INSTR = {
      choice: '\u0623\u062e\u062a\u0627\u0631 \u0627\u0644\u062c\u0648\u0627\u0628 \u0627\u0644\u0635\u062d\u064a\u062d.',
      tf: 'أختار: صحيح أم خطأ.',
      link: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u062b\u0645 \u0639\u0644\u0649 \u0643\u0644\u0645\u062a\u0647\u0627.',
      order: '\u0623\u0631\u062a\u0628 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062a.',
      cloze: '\u0623\u062e\u062a\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u062b\u0645 \u0627\u0644\u0641\u0631\u0627\u063a.',
      match: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u0639\u0646\u0635\u0631 \u062b\u0645 \u0639\u0644\u0649 \u062e\u0627\u0646\u062a\u0647 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.',
      multi: '\u0623\u062e\u062a\u0627\u0631 \u0643\u0644 \u0627\u0644\u0623\u062c\u0648\u0628\u0629 \u0627\u0644\u0635\u062d\u064a\u062d\u0629.',
      dictation: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u0633\u0645\u0627\u0639\u0629 \u0648\u0623\u0643\u062a\u0628 \u0645\u0627 \u0623\u0633\u0645\u0639\u0647.',
      paint: '\u0623\u062e\u062a\u0627\u0631 \u0627\u0644\u0644\u0648\u0646 \u062b\u0645 \u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u062c\u0632\u0621 \u0627\u0644\u0645\u0637\u0644\u0648\u0628.',
      counter: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 + \u0644\u0643\u0644 \u0639\u0646\u0635\u0631 \u062d\u062a\u0649 \u064a\u0628\u0644\u063a \u0627\u0644\u0639\u062f\u062f \u0627\u0644\u0645\u0637\u0644\u0648\u0628.',
      vop: '\u0623\u0643\u062a\u0628 \u0627\u0644\u0646\u062a\u064a\u062c\u0629 \u062a\u062d\u062a \u0627\u0644\u062e\u0637.',
      joints: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0633\u0645 \u0627\u0644\u0645\u0641\u0635\u0644 \u062b\u0645 \u0639\u0644\u0649 \u0631\u0642\u0645\u0647 \u0641\u064a \u0627\u0644\u0631\u0633\u0645.',
      zone: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u0639\u0646\u0635\u0631 \u062b\u0645 \u0639\u0644\u0649 \u0628\u064a\u062a\u0647.',
      tapart: '\u0623\u0636\u063a\u0637 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629.',
      arrows: '\u0633\u0645\u0650\u0651 \u0643\u0644 \u0639\u062f\u062f.',
      colorie: '\u0623\u062e\u062a\u0627\u0631 \u0627\u0644\u0644\u0648\u0646 \u062b\u0645 \u0627\u0644\u0635\u0648\u0631\u0629.',
      place: '\u0623\u062e\u062a\u0627\u0631 \u0642\u064a\u0645\u0629 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0645\u0633\u0637\u0631.',
      net: '\u0623\u0636\u0639 \u0643\u0644 \u0635\u0641\u0629 \u0641\u064a \u0645\u0643\u0627\u0646\u0647\u0627 \u0645\u0646 \u0627\u0644\u0634\u0628\u0643\u0629.',
      opwrite: '\u0623\u0643\u062a\u0628 \u0627\u0644\u0639\u062f\u062f\u064a\u0646 \u0641\u064a \u0627\u0644\u062e\u0627\u0646\u062a\u064a\u0646\u060c \u0623\u062e\u062a\u0627\u0631 \u2212 \u0623\u0648 +\u060c \u062b\u0645 \u0623\u0643\u062a\u0628 \u0627\u0644\u062c\u0648\u0627\u0628.'
    };
    /* consigne francaise : meme role, meme brievete, une seule ligne */
    var INSTR_FR = {
      choice: 'Choisis la bonne réponse.',
      tf: 'Vrai ou faux ?',
      link: 'Touche l\'image puis son mot.',
      order: 'Range les mots dans l\'ordre.',
      cloze: 'Choisis le mot, puis complète.',
      match: 'Choisis la forme qui convient.',
      multi: 'Choisis toutes les bonnes réponses.',
      dictation: 'Écoute puis écris ce que tu entends.',
      paint: 'Choisis une couleur puis touche la partie.',
      counter: 'Touche + pour chaque élément.',
      vop: 'Écris le résultat sous la ligne.',
      joints: 'Touche le nom puis son numéro.',
      zone: 'Touche l\'élément puis sa maison.',
      tapart: 'Touche la bonne image.',
      arrows: 'Nomme chaque numéro.',
      colorie: 'Choisis la couleur puis l\'image.',
      place: 'Choisis la valeur du chiffre souligné.',
      net: 'Place chaque case dans le quadrillage.',
      opwrite: 'Écris les deux nombres, puis la réponse.'
    };
    function plainTxt(t) {
      return String(t || '').replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
        .replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase();
    }
    function instrFor(b) {
      var txt = (fr ? INSTR_FR : INSTR)[b.t];
      if (!txt) return '';
      /* l'entete porte deja la consigne generique : inutile de la redire */
      if (b.t !== 'opwrite' && genLabel(b)) return '';
      var np = plainTxt(b.prompt), ni = plainTxt(txt);
      if (np && ni && (np.indexOf(ni) >= 0 || ni.indexOf(np) >= 0)) return '';
      var vp = (np.match(/^\S{3,}/) || [''])[0], vi = (ni.match(/^\S{3,}/) || [''])[0];
      if (vp && vi && vp === vi) return '';   /* meme verbe : la consigne est deja dite */
      return txt;
    }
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
      else if (b.t === 'opwrite') lab = fr ? 'Écris l\'opération et le résultat' : 'أكتب العملية والجواب';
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
      else if (b.t === 'check') lab = fr
        ? (b.img ? 'Coche les phrases qui correspondent à l\'image' : 'Coche si la phrase est correcte')
        : 'أعلّم إن كانت العبارة صحيحة';
      return lab || '';
    }
    /* francais : le texte de l'item, celui qui se lit a cote du haut-parleur */
    function frItemText(b) {
      var GAP = '___';
      var one = function (t) {
        return String(t == null ? '' : t).replace(/\{\d*\}|_{2,}/g, GAP).replace(/\s+/g, ' ').trim();
      };
      var t = b.t;
      /* un enonce propre (consigne francaise du type d'exercice) passe devant */
      if (b.say) return one(b.say);
      if (t === 'select' && (b.options || []).length && /\{\d*\}|_{2,}/.test(b.prompt || '')) {
        /* la phrase garde son trou : les choix viennent s'y loger (voir plus bas) */
        return one(b.prompt);
      }
      if (t === 'fill' && /\{\d*\}|_{2,}/.test(b.prompt || '')) return one(b.prompt);
      if (t === 'cloze' && (b.items || []).length) {
        return b.items.map(function (it) { return one([it.before || '', GAP, it.after || ''].join(' ')); }).join(' · ');
      }
      if (t === 'match' && (b.pairs || []).length) {
        return 'Relie chaque sujet à la forme qui convient.';
      }
      if (t === 'colorie' && b.say) return one(b.say);
      if (t === 'link' && (b.right || []).length) {
        /* les mots ne se repetent pas sur la ligne du haut : elle pose la question */
        if (b.scene) return 'Relie chaque numéro au mot qui convient.';
        return 'Relie chaque mot à son image.';
      }
      if (t === 'check' && (b.items || []).length) {
        /* la ligne du haut pose la question ; les phrases ne s'y répètent pas */
        return b.img ? 'Quelles phrases correspondent à l’image ?'
                     : 'Quelles phrases sont correctes ?';
      }
      if (t === 'order' && (b.items || []).length) {
        if (b.syll) return 'Range les syllabes pour former un mot.';
        return 'Range les mots pour former une phrase.';
      }
      return '';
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
      if (/[\u0600-\u06FF]/.test(plain)) return false;
      return plain.length <= 12 && /[0-9\u0660-\u0669]/.test(plain);
    }

    m.sections.forEach(function (sec, si) {
      window.RAIDA_SEC = sec;   /* le rendu d'un item peut dependre de sa section */
      var shead = el('div', 'section-head');
      if (m.embed) shead.style.display = 'none';
      shead.appendChild(el('span', 'code', sec.code || ''));
      shead.appendChild(el('span', 'ttl', sec.title || ''));
      if (!m.nomarks) shead.appendChild(el('span', 'pts', fmt(sec.points) + (fr ? (sec.points > 1 ? ' pts' : ' pt') : ' نقطة')));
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
        if (b.t === 'text' || b.t === 'say' || b.t === 'img' || b.t === 'page' || b.t === 'note' || b.t === 'list' || b.t === 'art') {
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
        var cardInstr = instrFor(b);
        /* francais : la ligne du haut porte l'item lui-meme (phrase a trous,
           mots a ranger, phrase avec ses choix) et la voix lit exactement
           cette ligne ; la consigne generique reste dans l'entete de section */
        var frItem = fr0 ? (frItemText(b) || ownPrompt || '') : '';
        var frInstr = fr0 ? frItem : '';
        var sp = el('button', 'q-say');
        sp.innerHTML = ICONS.speaker;
        sp.type = 'button';
        sp.setAttribute('aria-label', 'اسمع السؤال');
        sp.onclick = function () {
          /* francais : la voix lit exactement ce qui est ecrit sur la carte */
          var spoken;
          if (fr0) {
            var vis = (pr && pr.style.display !== 'none' && headPrompt)
              ? String(pr.textContent || '').replace(/\s+/g, ' ').trim() : '';
            spoken = [frInstr, vis].filter(Boolean).join('. ');
          } else {
            spoken = cardInstr
              ? cardInstr.replace(/\s*\.$/, '') + (rawPrompt ? '. ' + rawPrompt : '.')
              : (b.say || (headIsLabel ? (headLabel ? headLabel + '. ' : '') + (rawPrompt || '') : rawPrompt) || '');
          }
          window.RAIDA_SPEAK(spoken, b.lang || s.lang || 'ar');
        };
        /* une feuille «ورقة» a ses propres boutons d'ecoute : pas de second
           haut-parleur muet au-dessus d'elle */
        if (!(fr0 && !frInstr) && b.t !== 'waraqa') qh.appendChild(sp);
        var head = headPrompt
          ? { prompt: headPrompt, prompt_note: b.prompt_note, dir: b.dir }
          : b;
        var pr = window.RAIDA_TYPES.promptEl(head, b.dir || (s.lang === 'fr' ? 'ltr' : 'rtl'));
        pr.style.flex = '1';
        qh.appendChild(pr);
        /* l'etiquette generique est deja dans l'entete de la section : la carte
           ne garde que son enonce propre, le haut-parleur reste. */
        var hidePr = !headPrompt || headPrompt === secInstr || (b.t === 'compare' && b.mode === 'sign');
        var frOwnPrompt = fr0 && !frItem && !!ownPrompt && headPrompt === ownPrompt;
        if (fr0) {
          if (frInstr) qh.insertBefore(el('div', 'q-instr q-instr-in', frInstr), pr);
          if (!frOwnPrompt) pr.style.display = 'none';
        } else if (hidePr) {
          pr.style.display = 'none';
        }
        card.appendChild(qh);
        if (frOwnPrompt) {
          /* l'enonce propre de la carte passe sous la ligne de consigne */
          qh.removeChild(pr);
          pr.style.display = '';
          var prow = el('div', 'q-prompt');
          prow.appendChild(pr);
          card.appendChild(prow);
        }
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
        if (cardInstr && !fr0) card.appendChild(el('div', 'q-instr', cardInstr));
        var qbody = el('div', 'q-body');
        card.appendChild(qbody);
        var inst = renderBlock(b, card);
        qbody.appendChild(inst.el);
        /* francais : les choix se posent dans la phrase, a la place du trou */
        if (fr0 && b.t === 'select' && /\{\d*\}|_{2,}/.test(b.prompt || '')) {
          var optRow = inst.el.querySelector('.opt-chips') || inst.el.querySelector('.opts');
          var instrBox = qh.querySelector('.q-instr-in');
          if (optRow && instrBox) {
            var parts = String(b.prompt).split(/\{\d*\}|_{2,}/);
            instrBox.textContent = '';
            if (parts[0]) instrBox.appendChild(document.createTextNode(parts[0]));
            optRow.classList.add('chips-inline');
            instrBox.appendChild(optRow);
            if (parts[1]) instrBox.appendChild(document.createTextNode(parts[1]));
            var lb0 = inst.el.querySelector('.lbl');
            if (lb0) lb0.style.display = 'none';
            if (!inst.el.querySelector('img, .choice-pic, .pic')) {
              inst.el.style.display = 'none';
              card.classList.add('q-card-solo');
            }
          }
        }
        /* francais : l'item est deja sur la ligne du haut, le corps ne le repete pas */
        if (fr0 && frItem && b.t === 'select') {
          var bl = inst.el.querySelector('.lbl');
          if (bl && bl.textContent.trim()) bl.style.display = 'none';
        }
        if (fr0 && frItem && b.t === 'colorie') {
          var cs2 = inst.el.querySelector('.clg-say');
          if (cs2) cs2.style.display = 'none';
        }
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
    var chk = el('button', 'primary', fr ? '✅ Corriger' : '✅ تصحيح');
    chk.type = 'button';
    chk.onclick = function () { checkModel(sid, mi); };
    var rst = el('button', 'ghost', fr ? '🔄 Recommencer' : '🔄 إعادة');
    rst.type = 'button';
    rst.onclick = function () { S.ans = {}; viewModel(sid, mi); };
    bar.appendChild(chk);
    bar.appendChild(rst);
    if (totalScored > 0) app.appendChild(bar);
    S.bar = { chk: chk, el: bar };

    function updateProgress() {
      var done = S.live.filter(function (x) { return x.inst.answered(); }).length;
      var pct = totalScored ? Math.round(done / totalScored * 100) : 0;
      fill.style.width = pct + '%';
      lab.textContent = fr ? (done + ' / ' + totalScored + ' questions') : (done + ' من ' + totalScored + ' سؤالا');
    }
    S.updateProgress = updateProgress;
    updateProgress();
    window.scrollTo(0, 0);
  }

  /* ٠-٩ et ۰-۹ tapés au clavier valent 0-9, dans tous les champs de saisie */
  var EASTERN = '٠١٢٣٤٥٦٧٨٩', PERSIAN = '۰۱۲۳۴۵۶۷۸۹';
  function latinDigits(v) {
    return String(v).replace(/[٠-٩۰-۹]/g, function (d) {
      var i = EASTERN.indexOf(d);
      if (i < 0) i = PERSIAN.indexOf(d);
      return i < 0 ? d : String(i);
    });
  }
  /* l'application passe en arriere-plan, ou la page s'en va : on coupe */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
  });
  window.addEventListener('pagehide', function () {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
  });
  window.addEventListener('blur', function () {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA')) return;
    var v = t.value, nv = latinDigits(v);
    if (nv === v) return;
    var pos = t.selectionStart;
    t.value = nv;
    try { t.setSelectionRange(pos, pos); } catch (err) { }
  }, true);

  function isScored(b) {
    if (b.t === 'text' || b.t === 'say' || b.t === 'img' || b.t === 'page' || b.t === 'note' || b.t === 'list' || b.t === 'art') return false;
    return b.points !== 0;
  }

  function renderBlock(b, card) {
    var st = S.ans[b.id] || (S.ans[b.id] = {});
    var fn = window.RAIDA_TYPES[b.t];
    if (!fn) {
      var d = el('div', 'muted', (window.RAIDA_LANG === 'fr' ? 'Type inconnu : ' : 'نوع غير معروف: ') + b.t);
      return { el: d, credit: function () { return 0; }, answered: function () { return false; }, mark: function () { }, fix: function () { return ''; } };
    }
    var inst = fn(b, st, function () { if (S.updateProgress) S.updateProgress(); });
    if (b.img && b.t !== 'blocks' && b.t !== 'text' && b.t !== 'arrowimg' && b.t !== 'hotspot' && b.t !== 'jointcolor' && b.t !== 'jointarrow' && !(b.t === 'paint' && b.kind === 'doc')) {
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
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    if (S.checked) return;
    S.checked = true;
    if (S.bar && S.bar.chk) {
      S.bar.chk.textContent = window.RAIDA_LANG === 'fr' ? '✓ Corrigé' : '✓ تم التصحيح';
      S.bar.chk.disabled = true;
    }
    var m = S.model;
    var res = scoreModel(m);
    S.lastResult = res;
    S.live.forEach(function (x) {
      if (!isScored(x.b)) {
        /* bloc non note (coloriage libre) : on accuse reception, sans note */
        x.card.classList.add('done');
        x.inst.el.appendChild(el('div', 'done-badge', window.RAIDA_LANG === 'fr' ? '✓ Fait' : '✓ تم'));
        x.inst.el.querySelectorAll('input,select,textarea,button').forEach(function (n) {
          if (n.tagName !== 'BUTTON') n.disabled = true;
        });
        return;
      }
      var c = x.inst.credit();
      /* la correction est lue AVANT mark() : certains types remettent la
         bonne reponse dans le champ, ce qui effacerait celle de l'eleve */
      var f = x.inst.fix();
      x.fixText = f;
      x.inst.mark(c >= 0.999);
      x.card.classList.add(c >= 0.999 ? 'ok' : 'no');
      if (c < 0.999 && f) {
        var fe = el('div', 'fix', f);
        x.inst.el.appendChild(fe);
      }
      x.inst.el.querySelectorAll('input,select,textarea,button').forEach(function (n) {
        if (n.tagName !== 'BUTTON') n.disabled = true;
      });
    });
    S.live.forEach(function (x) { S.ans[x.b.id].locked = true; });

    /* best score : jamais pour un modele sans notes */
    if (!m.nomarks) {
      var key = bestKey(sid, m.id);
      var prev = best(sid, m.id);
      if (prev == null || res.total > prev) store(key, String(res.total));
    }

    showResult(res, sid, mi);
  }

  function encouraging(t, fr) {
    if (fr) {
      if (t >= 9) return ['🏆', 'Excellent ! Tu es un champion.'];
      if (t >= 7) return ['🌟', 'Bravo ! Tu y es presque.'];
      if (t >= 5) return ['👏', 'Bien ! Revois tes erreurs et tu progresseras.'];
      return ['💪', 'Courage ! Chaque essai t\'apprend quelque chose.'];
    }
    if (t >= 9) return ['🏆', 'ممتاز! أنت بطل.'];
    if (t >= 7) return ['🌟', 'أحسنت! بقي القليل للقمة.'];
    if (t >= 5) return ['👏', 'جيد! راجع أخطاءك وستتحسن.'];
    return ['💪', 'لا تيأس! كل محاولة تعلّمك شيئا.'];
  }

  function showResult(res, sid, mi) {
    var fr = !!(DATA[sid] && DATA[sid].lang === 'fr');
    window.RAIDA_LANG = fr ? 'fr' : 'ar';
    if (S.bar && S.bar.el && S.bar.el.parentNode) S.bar.el.parentNode.removeChild(S.bar.el);
    var box = el('div', 'result');
    box.id = 'result-box';
    var nm = !!(S.model && S.model.nomarks);
    if (nm) {
      /* modele sans notes : on corrige, on n'affiche aucun total */
      box.appendChild(el('div', 'stars', '✅'));
      box.appendChild(el('div', 'msg', fr ? 'Corrigé. Revois tes erreurs puis recommence.' : 'تمّ التصحيح. راجع ما أخطأت فيه ثم أعد المحاولة.'));
      box.appendChild(el('div', 'muted', fr ? 'Ce modèle ne compte pas de points : juste vrai ou faux.' : 'هذا النموذج بلا نقط: الصواب والخطأ فقط.'));
    } else {
      var ring = el('div', 'score-ring');
      ring.style.setProperty('--p', Math.max(0, Math.min(100, res.total * 10)));
      var inner = el('div', 'center');
      inner.appendChild(el('div', 'val', fmt(res.total)));
      inner.appendChild(el('div', 'of', fr ? 'sur 10' : 'من 10'));
      ring.appendChild(inner);
      box.appendChild(ring);
      var e = encouraging(res.total, fr);
      box.appendChild(el('div', 'stars', e[0]));
      box.appendChild(el('div', 'msg', e[1]));
      var who = store('raida.name');
      if (who) box.appendChild(el('div', 'who', (fr ? 'Note de ' : 'النقطة لـ ') + who));
      var det = el('div', 'detail');
      res.sections.forEach(function (s) {
        var r = el('div', 'row2');
        r.appendChild(el('span', null, (s.code ? s.code + ' · ' : '') + (s.title || '')));
        var b = el('b', 'num', fmt(s.score) + ' / ' + s.points);
        r.appendChild(b);
        det.appendChild(r);
      });
      box.appendChild(det);
    }

    var acts = el('div', 'result-actions');
    var again = el('button', 'primary', fr ? '🔄 Recommencer' : '🔄 أعد المحاولة');
    again.type = 'button';
    again.onclick = function () { S.ans = {}; viewModel(sid, mi); };
    var review = el('button', 'ghost', fr ? '🔍 Voir mes erreurs' : '🔍 راجع أخطائي');
    review.type = 'button';
    review.onclick = function () { reviewMistakes(sid, mi); };
    acts.appendChild(again);
    acts.appendChild(review);
    if (canPrint()) {
      var p2 = el('button', 'ghost', fr ? '🖨️ Imprimer le modèle A4' : '🖨️ طبع النموذج A4');
      p2.type = 'button';
      p2.onclick = function () { printModel(sid, mi); };
      acts.appendChild(p2);
    }
    if (window.html2pdf && !nm) {
      var pdf = el('button', 'ghost', fr ? '📄 Télécharger le résultat PDF' : '📄 حمّل النتيجة PDF');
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


  /* ================= feuille A4 imprimable ================= */
  var A4_W_MM = 180, A4_PAGE_MM = 266;

  function pmm(px) { return px / (document.documentElement.clientWidth / (window.innerWidth || 1)) / 3.7795; }

  function a4el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function a4lines(n, h) {
    var box = a4el('div', 'a4-lines');
    for (var i = 0; i < n; i++) {
      var l = a4el('div', 'a4-line');
      if (h) l.style.height = h + 'mm';
      box.appendChild(l);
    }
    return box;
  }
  function a4box() { return a4el('span', 'a4-box'); }
  function a4blank(w) {
    var b = a4el('span', 'a4-blank');
    if (w) b.style.minWidth = w + 'mm';
    return b;
  }
  /* une image SVG inline est d'abord rasterisee en PNG (un <svg> inline ou
     une data-URI SVG sortent mal du canvas de html2canvas) */
  var PNG_CACHE = {};
  function rasterizeSvg(svgHtml, px) {
    return new Promise(function (res) {
      try {
        var img = new Image();
        var s2 = String(svgHtml).replace('<svg ', '<svg width="' + px + '" height="' + px + '" ');
        img.onload = function () {
          try {
            var c = document.createElement('canvas');
            c.width = px; c.height = px;
            c.getContext('2d').drawImage(img, 0, 0, px, px);
            res(c.toDataURL('image/png'));
          } catch (e) { res(null); }
        };
        img.onerror = function () { res(null); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s2);
      } catch (e) { res(null); }
    });
  }
  function splitSvgs(html) {
    var out = [], re = /<svg[\s\S]*?<\/svg>/g, mm;
    while ((mm = re.exec(String(html || ''))) !== null) out.push(mm[0]);
    return out;
  }
  function collectSvgs(m) {
    var out = [];
    function add(x) { splitSvgs(x).forEach(function (y) { if (out.indexOf(y) < 0) out.push(y); }); }
    m.sections.forEach(function (sec) {
      (sec.blocks || []).forEach(function (b) {
        if (b.svg) add(b.svg);
        if (b.pics) b.pics.forEach(add);
        if (b.items) b.items.forEach(function (it) { if (it && it.svg) add(it.svg); });
      });
    });
    return out;
  }
  /* une illustration large (scène) : on garde ses proportions sur le papier */
  function a4svgBox(html, wmm) {
    var d = a4el('div', 'a4-art');
    if (!html) return d;
    var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(html);
    var w = vb ? +vb[1] : 360, h = vb ? +vb[2] : 360;
    var W = 720, H = Math.round(720 * h / w);
    var img = document.createElement('img');
    img.src = PNG_CACHE[html] || ('data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(html.replace('<svg ', '<svg width="' + W + '" height="' + H + '" ')));
    img.alt = '';
    img.style.width = wmm + 'mm';
    img.style.height = (wmm * h / w) + 'mm';
    img.style.objectFit = 'contain';
    img.style.display = 'block';
    d.appendChild(img);
    return d;
  }
  function a4svg(html, cls, wmm) {
    var d = a4el('div', cls || 'a4-art');
    if (!html) return d;
    splitSvgs(html).forEach(function (one) {
      var img = document.createElement('img');
      img.src = PNG_CACHE[one] || ('data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(one.replace('<svg ', '<svg width="480" height="480" ')));
      img.alt = '';
      img.style.width = (wmm || 44) + 'mm';
      img.style.height = (wmm || 44) + 'mm';
      img.style.objectFit = 'contain';
      img.style.display = 'block';
      d.appendChild(img);
    });
    return d;
  }
  /* une forme : chemin SVG -> image, comme les illustrations */
  function a4shapeMarkup(o) {
    var P = (window.RAIDA_SHAPE_PATH || {})[o.s] || '';
    var col = o.c || '#0f2a5c';
    var fill = o.f === 0 ? 'none' : col;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">' +
      '<g fill="' + fill + '" stroke="' + col + '" stroke-width="1.6">' + P + '</g></svg>';
  }
  function a4shape(o, wmm, cls) {
    var d = a4el('div', cls || 'a4-shq-img');
    var img = document.createElement('img');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(a4shapeMarkup(o));
    img.alt = '';
    img.style.width = wmm + 'mm';
    img.style.height = wmm + 'mm';
    img.style.display = 'block';
    d.appendChild(img);
    return d;
  }
  /* une forme tapee en caractere se dessine aussi sur la feuille */
  function a4pic(pic) {
    var m = String(pic || '').trim();
    var map = {
      '\u25CF': ['circle', 1], '\u25CB': ['circle', 0], '\u25EF': ['circle', 0],
      '\u25A0': ['square', 1], '\u25A1': ['square', 0], '\u25AD': ['rect', 1],
      '\u25B2': ['triangle', 1], '\u25B3': ['triangle', 0],
      '\u2605': ['star', 1], '\u2606': ['star', 0], '\u2665': ['heart', 1]
    };
    var cols = { circle: '#2f8f4e', square: '#2f6fb5', triangle: '#e08a2e', rect: '#7b5ea7', star: '#d4a017', heart: '#d1495b' };
    var hit = map[m];
    if (hit) {
      var wrap = a4el('div', 'a4-pic');
      wrap.appendChild(a4shape({ s: hit[0], c: cols[hit[0]], f: hit[1] }, 22));
      return wrap;
    }
    return a4el('div', 'a4-pic', m);
  }

  function a4opt(letter, text) {
    var row = a4el('div', 'a4-opt');
    row.appendChild(a4box());
    if (letter) row.appendChild(a4el('span', 'a4-key', letter));
    row.appendChild(a4el('span', 'a4-opt-t', text));
    return row;
  }
  var QN = 0;
  function a4stem(t, b) {
    var d = a4el('div', 'a4-q');
    d.appendChild(a4el('span', 'a4-num', String(++QN)));
    d.appendChild(document.createTextNode(' ' + (t || '')));
    if (b && (b.say || b.t === 'say')) d.appendChild(a4el('span', 'a4-say', '🔈'));
    return d;
  }

  /* un bloc du modele, rendu pour le papier (aucune reponse, aucune note) */
  function printBlock(b) {
    var box = a4el('div', 'a4-item');
    var t = b.t;
    /* langue du bloc : les resumes de francais s'impriment de gauche a droite */
    if (b.dir) {
      box.setAttribute('dir', b.dir);
      if (b.dir === 'ltr') box.style.textAlign = 'left';
    }
    /* l'image de l'item (consigne « observe l'image ») s'imprime au-dessus */
    if (b.img && t !== 'img' && t !== 'page' && t !== 'text' && t !== 'note' && t !== 'list' && t !== 'art' && t !== 'arrowimg') {
      var bim = document.createElement('img');
      bim.src = b.img;
      bim.alt = '';
      bim.style.width = '32mm';
      bim.style.height = '32mm';
      bim.style.objectFit = 'contain';
      bim.style.display = 'block';
      bim.style.margin = '1mm 0 2mm';
      box.appendChild(bim);
    }

    if (t === 'note') {
      box.className = 'a4-note';
      box.textContent = b.text || '';
      return box;
    }
    if (t === 'text' || t === 'say') {
      box.className = 'a4-text';
      if (b.title) box.appendChild(a4el('h3', null, b.title));
      box.appendChild(a4el('p', null, b.body || b.prompt || b.text || ''));
      return box;
    }
    if (t === 'img') {
      box.className = 'a4-img';
      var pim = document.createElement('img');
      if (b.cls) pim.className = b.cls;
      pim.src = b.src;
      pim.alt = b.alt || '';
      box.appendChild(pim);
      return box;
    }
    if (t === 'art') {
      box.className = 'a4-art-wrap';
      box.appendChild(a4svg(b.svg, 'a4-art', 38));
      return box;
    }
    if (t === 'list') {
      box.className = 'a4-list';
      (b.items || []).forEach(function (x, i) {
        box.appendChild(a4el('div', null, (i + 1) + '. ' + x));
      });
      return box;
    }
    if (t === 'arrowimg') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      if (b.img) {
        var aim = document.createElement('img');
        aim.src = b.img;
        aim.alt = '';
        aim.style.cssText = 'width:72mm;display:block;margin:1mm 0 2mm;border-radius:2mm';
        box.appendChild(aim);
      }
      var awrap = a4el('div', 'a4-link');
      var acolN = a4el('div', 'a4-link-col');
      var acolW = a4el('div', 'a4-link-col');
      (b.items || []).forEach(function (it) {
        acolN.appendChild(a4el('div', 'a4-link-row', String(it.n) + '. '));
      });
      (b.items || []).slice().reverse().forEach(function (it) {
        acolW.appendChild(a4el('div', 'a4-link-row', it.answer));
      });
      awrap.appendChild(acolN); awrap.appendChild(acolW);
      box.appendChild(awrap);
      return box;
    }
    if (t === 'choice' || t === 'multi' || t === 'select') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      if (b.pic) box.appendChild(a4pic(b.pic));
      var letters = window.RAIDA_LANG === 'fr' ? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] : ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د'];
      if (t === 'select') {
        var row = a4el('div', 'a4-tiles');
        (b.options || []).forEach(function (o) { row.appendChild(a4el('span', 'a4-tile', o)); });
        box.appendChild(row);
      } else {
        (b.options || []).forEach(function (o, i) { box.appendChild(a4opt(letters[i] || String(i + 1), o)); });
      }
      return box;
    }
    if (t === 'tf') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var tfr = a4el('div', 'a4-tiles');
      tfr.appendChild(a4el('span', 'a4-tile', window.RAIDA_LANG === 'fr' ? 'VRAI ☐' : '\u0635\u064e\u062d\u0650\u064a\u062d \u2610'));
      tfr.appendChild(a4el('span', 'a4-tile', window.RAIDA_LANG === 'fr' ? 'FAUX ☐' : '\u062e\u064e\u0637\u064e\u0623 \u2610'));
      box.appendChild(tfr);
      return box;
    }
    if (t === 'check') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      if (b.pic) box.appendChild(a4pic(b.pic));
      (b.items || []).forEach(function (it) {
        box.appendChild(a4opt('', (typeof it === 'string') ? it : (it && (it.text || it.t) || '')));
      });
      return box;
    }
    /* les blocs de lecon (maths) : la question, la figure, la place pour repondre */
    if (/^sheet-/.test(t)) {
      if (t === 'sheet-sum') {
        box.className = 'a4-note';
        if (b.q) box.appendChild(a4el('div', 'a4-q', b.q));
        if (b.svg) box.appendChild(a4svg(b.svg, 'a4-fig', 58));
        (b.lines || []).forEach(function (x) { box.appendChild(a4el('div', null, x)); });
        return box;
      }
      if (t === 'sheet-col') {
        box.appendChild(a4stem(String(b.a) + ' ' + (b.op === '-' ? '\u2212' : '+') + ' ' + b.b + ' =', b));
        box.appendChild(a4lines(1));
        return box;
      }
      if (t === 'sheet-fill') {
        if (b.q) box.appendChild(a4stem(b.q, b));
        if (b.svg) box.appendChild(a4svg(b.svg, 'a4-fig', 52));
        String(b.prompt || '').split('\n').forEach(function (line) {
          var row = a4el('div', 'a4-cloze');
          var parts = line.split(/_{2,}/);
          parts.forEach(function (pp, i) {
            if (pp) row.appendChild(a4el('span', null, pp));
            if (i < parts.length - 1) row.appendChild(a4blank(22));
          });
          box.appendChild(row);
        });
        return box;
      }
      if (t === 'sheet-seq') {
        if (b.q) box.appendChild(a4stem(b.q, b));
        (b.rows || []).forEach(function (r) {
          var row = a4el('div', 'a4-cloze');
          (r.seq || []).forEach(function (v) {
            if (v == null) row.appendChild(a4blank(18));
            else row.appendChild(a4el('span', null, String(v)));
          });
          box.appendChild(row);
        });
        return box;
      }
      if (t === 'sheet-tab4') {
        if (b.q) box.appendChild(a4stem(b.q, b));
        var tiles = a4el('div', 'a4-tiles');
        for (var i4 = 1; i4 <= b.upto; i4++) {
          tiles.appendChild(a4el('span', 'a4-tile', b.n + ' × ' + i4 + ' =' + (b.given.indexOf(i4) >= 0 ? ' ' + (b.n * i4) : ' ....')));
        }
        box.appendChild(tiles);
        return box;
      }
      if (t === 'sheet-multiples') {
        if (b.q) box.appendChild(a4stem(b.q, b));
        var mt = a4el('div', 'a4-tiles');
        (b.nums || []).forEach(function (v) { mt.appendChild(a4el('span', 'a4-tile', String(v))); });
        box.appendChild(mt);
        return box;
      }
      if (t === 'sheet-yn') {
        if (b.q) box.appendChild(a4stem(b.q, b));
        (b.rows || []).forEach(function (r) { box.appendChild(a4opt('', r.lab)); });
        return box;
      }
      if (t === 'sheet-tab') {
        if (b.q) box.appendChild(a4stem(b.q, b));
        var gt = a4el('div', 'a4-tiles');
        (b.rows || []).forEach(function (r) {
          (b.cols || []).forEach(function (c) { gt.appendChild(a4el('span', 'a4-tile', r + ' × ' + c + ' =')); });
        });
        box.appendChild(gt);
        return box;
      }
      if (b.q) box.appendChild(a4stem(b.q, b));
      if (b.svg) box.appendChild(a4svg(b.svg, 'a4-fig', 55));
      box.appendChild(a4lines(1));
      return box;
    }
    if (t === 'cloze') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var bank = a4el('div', 'a4-bank');
      (b.bank || []).forEach(function (w) { bank.appendChild(a4el('span', 'a4-chip', w)); });
      box.appendChild(bank);
      (b.items || []).forEach(function (it) {
        var row = a4el('div', 'a4-cloze');
        if (it.svg) row.appendChild(a4svg(it.svg, 'a4-cloze-art', 26));
        else if (it.img) {
          var cw = a4el('div', 'a4-cloze-art');
          var cim = document.createElement('img');
          cim.src = String(it.img).replace(/^<img[^>]*src="([^"]+)".*$/, '$1');
          cim.alt = '';
          cim.style.width = '24mm'; cim.style.height = '24mm';
          cim.style.objectFit = 'contain'; cim.style.display = 'block';
          cw.appendChild(cim); row.appendChild(cw);
        }
        var sen = a4el('div', 'sen');
        sen.appendChild(a4el('span', null, (it.before ? it.before + ' ' : '')));
        sen.appendChild(a4blank(26));
        sen.appendChild(a4el('span', null, (it.after ? ' ' + it.after : '')));
        row.appendChild(sen);
        box.appendChild(row);
      });
      return box;
    }
    if (t === 'order') {
      box.appendChild(a4stem(b.prompt || '', b));
      var tiles = a4el('div', 'a4-tiles');
      (b.items || []).forEach(function (w) { tiles.appendChild(a4el('span', 'a4-tile', w)); });
      box.appendChild(tiles);
      box.appendChild(a4el('div', 'a4-hint', window.RAIDA_LANG === 'fr' ? 'Je range les mots et j\'écris la phrase :' : 'أُرَتِّبُ الْكَلِمَاتِ وَأَكْتُبُ الْجُمْلَةَ:'));
      box.appendChild(a4lines(2));
      return box;
    }
    if (t === 'shapeseq') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var srow = a4el('div', 'a4-shq');
      (b.seq || []).forEach(function (o) {
        var cell = a4el('div', 'a4-shq-cell');
        cell.appendChild(a4shape(o, 8.4 * (o.z || 1)));
        srow.appendChild(cell);
      });
      srow.appendChild(a4el('div', 'a4-shq-cell a4-shq-ask', window.RAIDA_LANG === 'fr' ? '?' : '؟'));
      box.appendChild(srow);
      var orow = a4el('div', 'a4-shq-opts');
      (b.options || []).forEach(function (o) {
        var cell = a4el('div', 'a4-shq-opt');
        cell.appendChild(a4box());
        cell.appendChild(a4shape(o, 11 * (o.z || 1)));
        orow.appendChild(cell);
      });
      box.appendChild(orow);
      return box;
    }
    if (t === 'shapedraw') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var drow = a4el('div', 'a4-shq');
      (b.seq || []).forEach(function (o) {
        var dc = a4el('div', 'a4-shq-cell');
        dc.appendChild(a4shape(o, 8.4 * (o.z || 1)));
        drow.appendChild(dc);
      });
      for (var db = 0; db < (b.blanks || 2); db++) drow.appendChild(a4el('div', 'a4-shq-cell a4-shq-blank'));
      box.appendChild(drow);
      return box;
    }
    if (t === 'link') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var lw = a4el('div', 'a4-link');
      var colA = a4el('div', 'a4-link-col'), colB = a4el('div', 'a4-link-col');
      var picsL = (b.leftImg || []);
      (b.left || []).forEach(function (x, i) {
        var row = a4el('div', 'a4-link-row');
        if (picsL[i]) {
          var mm2 = /<img[^>]*src="([^"]+)"/.exec(String(picsL[i])) || /src="([^"]+)"/.exec(String(picsL[i]));
          var im2 = document.createElement('img');
          im2.src = mm2 ? mm2[1] : String(picsL[i]);
          im2.alt = '';
          im2.style.width = '18mm'; im2.style.height = '18mm'; im2.style.objectFit = 'contain';
          row.appendChild(im2);
        }
        row.appendChild(a4el('span', null, (i + 1) + '. ' + (x || '')));
        colA.appendChild(row);
      });
      (b.right || []).forEach(function (x, i) {
        colB.appendChild(a4el('div', 'a4-link-row', '• ' + x));
      });
      lw.appendChild(colA); lw.appendChild(colB); box.appendChild(lw);
      return box;
    }
    if (t === 'zone') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var zt = a4el('div', 'a4-tiles');
      (b.items || []).forEach(function (it) {
        var w = Array.isArray(it) ? it[0] : (it && (it.w || it.word) || '');
        zt.appendChild(a4el('span', 'a4-tile', w));
      });
      box.appendChild(zt);
      (b.zones || []).forEach(function (z) {
        var zr = a4el('div', 'a4-zone');
        zr.appendChild(a4el('span', 'a4-zone-h', z + ' : '));
        zr.appendChild(a4el('span', 'a4-zone-line', ''));
        box.appendChild(zr);
      });
      return box;
    }
    if (t === 'tapart') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var grid = a4el('div', 'a4-tap');
      (b.pics || []).forEach(function (s) {
        var fig = a4el('div', 'a4-tap-cell');
        var mm = /<img[^>]*src="([^"]+)"/.exec(String(s || ''));
        if (mm) {
          var wrap = a4el('div', 'a4-tap-art');
          var im = document.createElement('img');
          im.src = mm[1]; im.alt = '';
          im.style.width = '38mm'; im.style.height = '38mm';
          im.style.objectFit = 'contain'; im.style.display = 'block';
          wrap.appendChild(im); fig.appendChild(wrap);
        } else {
          fig.appendChild(a4svg(s, 'a4-tap-art', 38));
        }
        fig.appendChild(a4box());
        grid.appendChild(fig);
      });
      box.appendChild(grid);
      return box;
    }
    if (t === 'arrows') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      box.appendChild(a4svgBox(b.svg, 140));
      (b.items || []).forEach(function (it) {
        var row = a4el('div', 'a4-cloze');
        row.appendChild(a4el('span', null, it.n + '. '));
        row.appendChild(a4blank(42));
        box.appendChild(row);
      });
      return box;
    }
    if (t === 'colorie') {
      box.appendChild(a4svgBox(b.svg, 140));
      if (b.say) box.appendChild(a4el('div', 'a4-hint', b.say));
      return box;
    }
    if (t === 'opwrite') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var secP = window.RAIDA_SEC || null;
      var isProb = false;
      if (secP) {
        if (/^\s*RP/i.test(String(secP.code || ''))) isProb = true;
        else if (/\u0645\u0633\u0627\u0626\u0644|\u0645\u0633\u0623\u0644\u0629/.test(String(secP.title || ''))) isProb = true;
      }
      var orow2 = a4el('div', 'a4-op' + (isProb ? '' : ' a4-op2'));
      if (isProb) {
        /* probleme : nombre, signe, nombre, =, resultat */
        orow2.appendChild(a4el('span', 'a4-opbox', ''));
        orow2.appendChild(a4el('span', 'a4-opbox a4-opsg', ''));
        orow2.appendChild(a4el('span', 'a4-opbox', ''));
        orow2.appendChild(a4el('span', 'a4-opeq', '='));
        orow2.appendChild(a4el('span', 'a4-opbox', ''));
      } else {
        /* exercice : l'operation puis le resultat */
        orow2.appendChild(a4el('span', 'a4-opbox a4-opop', ''));
        orow2.appendChild(a4el('span', 'a4-opeq', '='));
        orow2.appendChild(a4el('span', 'a4-opbox a4-opans', ''));
      }
      box.appendChild(orow2);
      if (b.unit) box.appendChild(a4el('div', 'a4-hint', b.unit));
      return box;
    }
    if (t === 'match') {
      /* relier : la liste des formes puis une ligne pointillee par sujet */
      box.appendChild(a4stem(b.prompt || 'Je relie chaque sujet à la forme qui convient.', b));
      if (b.options && b.options.length) {
        var mob = a4el('div', 'a4-bank');
        b.options.forEach(function (o) { mob.appendChild(a4el('span', 'a4-chip', o)); });
        box.appendChild(mob);
      }
      (b.pairs || []).forEach(function (p) {
        var mr = a4el('div', 'a4-zone');
        mr.appendChild(a4el('span', 'a4-zone-h', p[0] + ' →'));
        mr.appendChild(a4el('span', 'a4-zone-line', ''));
        box.appendChild(mr);
      });
      return box;
    }
    if (t === 'fill' || t === 'nline' || t === 'vsetup' || t === 'chain') {
      /* le trou s'imprime en pointilles, pas en « {} » */
      var fillP = String(b.prompt || '');
      if (/\{\d*\}|_{2,}/.test(fillP)) {
        var bb = {};
        Object.keys(b).forEach(function (k) { bb[k] = b[k]; });
        bb.prompt = fillP.replace(/\{\d*\}|_{2,}/g, ' .......... ');
        /* une operation imprimee reste de gauche a droite, sinon le texte RTL la renverse */
        if (/^[\s\d\u0660-\u0669+\-\u2212\u2013\u2014\u00D7x\u00F7\/=.]+$/.test(bb.prompt)) {
          bb.prompt = '\u2066' + bb.prompt.replace(/^\s+|\s+$/g, '') + '\u2069';
        }
        box.appendChild(a4stem(bb.prompt, bb));
      } else if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      if (b.bank && b.bank.length) {
        var fbk = a4el('div', 'a4-bank');
        b.bank.forEach(function (w) { fbk.appendChild(a4el('span', 'a4-chip', w)); });
        box.appendChild(fbk);
        box.appendChild(a4lines(1));
        return box;
      }
      box.appendChild(a4lines(1));
      return box;
    }
    if (t === 'table') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      var tbank = a4el('div', 'a4-bank');
      (b.items || []).forEach(function (w) { tbank.appendChild(a4el('span', 'a4-chip', w)); });
      box.appendChild(tbank);
      var trow = a4el('div', 'a4-tiles');
      (b.columns || []).forEach(function (name) {
        trow.appendChild(a4el('span', 'a4-tile', name + ' : ..............'));
      });
      box.appendChild(trow);
      return box;
    }
    if (t === 'dictation') {
      if (b.prompt) box.appendChild(a4stem(b.prompt, b));
      box.appendChild(a4lines(2));
      return box;
    }
    /* type inconnu : enonce + une ligne pour repondre */
    if (b.prompt || b.label) box.appendChild(a4stem(b.prompt || b.label));
    box.appendChild(a4lines(1));
    return box;
  }

  function buildPrint(sid, mi) {
    var s = DATA[sid];
    var n = S.stage || 1;
    var m = stageModels(s, n)[mi];
    var root = document.createElement('div');
    root.className = 'a4-root' + (window.RAIDA_LANG === 'fr' ? ' a4-ltr' : '');
    if (window.RAIDA_LANG === 'fr') { root.style.direction = 'ltr'; root.style.textAlign = 'left'; }
    var sheet = document.createElement('div');
    sheet.className = 'a4-sheet';
    if (window.RAIDA_LANG === 'fr') { sheet.style.direction = 'ltr'; sheet.style.textAlign = 'left'; }

    /* entete */
    QN = 0;
    var hd = document.createElement('div');
    hd.className = 'a4-head';
    var band = document.createElement('div');
    band.className = 'a4-band';
    var br = document.createElement('div');
    br.className = 'a4-brand';
    br.appendChild(a4el('span', 'a4-dot', 'ر'));
    var bt = document.createElement('div');
    bt.appendChild(a4el('div', 'a4-brand-t', 'المدرسة الرائدة'));
    bt.appendChild(a4el('div', 'a4-brand-s', window.RAIDA_LANG === 'fr' ? '2e année primaire' : 'المستوى الثاني ابتدائي'));
    br.appendChild(bt);
    band.appendChild(br);
    var bm = document.createElement('div');
    bm.className = 'a4-band-m';
    bm.appendChild(a4el('div', 'a4-title', m.title));
    bm.appendChild(a4el('div', 'a4-sub', window.RAIDA_LANG === 'fr' ? ('Période ' + n + ' · Français') : ('المرحلة ' + n + ' · ' + s.name)));
    band.appendChild(bm);
    hd.appendChild(band);
    var who = document.createElement('div');
    who.className = 'a4-who';
    who.appendChild(a4el('span', 'a4-lab', window.RAIDA_LANG === 'fr' ? 'Nom :' : 'الاسم:'));
    who.appendChild(a4blank());
    who.appendChild(a4el('span', 'a4-lab', window.RAIDA_LANG === 'fr' ? 'Date :' : 'التاريخ:'));
    var dl = a4blank();
    dl.style.maxWidth = window.RAIDA_LANG === 'fr' ? '38mm' : '45mm';
    who.appendChild(dl);
    hd.appendChild(who);
    sheet.appendChild(hd);

    /* items dans l'ordre du modele */
    var items = [{ el: hd, head: true }];
    var PLAIN = { note: 1, art: 1, list: 1, text: 1, say: 1, img: 1 };
    m.sections.forEach(function (sec) {
      window.RAIDA_SEC = sec;   /* meme regle qu'a l'ecran */
      if (!sec.blocks || !sec.blocks.length) return;
      var sh = document.createElement('div');
      sh.className = 'a4-sec';
      var frSheet = /[A-Za-z]{3}/.test(String(sec.title || '')) || String((window.RAIDA_LANG || '')).toLowerCase().indexOf('fr') === 0;
      if (frSheet) { sh.setAttribute('dir', 'ltr'); sh.style.textAlign = 'left'; sh.style.borderRight = '0'; sh.style.borderLeft = '1.2mm solid var(--accent,#0f2a5c)'; }
      sh.textContent = (sec.code ? sec.code + ' · ' : '') + sec.title;
      items.push({ el: sh, head: true });
      var buf = [];
      function flush() {
        if (!buf.length) return;
        if (buf.length === 1) { items.push({ el: buf[0], head: false }); }
        else {
          var g = document.createElement('div');
          g.className = 'a4-group';
          buf.forEach(function (x) { g.appendChild(x); });
          items.push({ el: g, head: false, group: true });
        }
        buf = [];
      }
      var bl = sec.blocks;
      var lastSub = null;
      for (var bi = 0; bi < bl.length; bi++) {
        var b = bl[bi];
        var next = bl[bi + 1];
        /* une note qui suit des images reste avec elles */
        if (b.t === 'note' && lastSub && !(next && next.t === 'art')) { lastSub.appendChild(printBlock(b)); continue; }
        /* une consigne reste collee aux images qu'elle introduit */
        if ((b.t === 'note' || b.t === 'say' || b.t === 'text') && next && next.t === 'art') {
          var sub = document.createElement('div');
          sub.className = 'a4-sub';
          sub.appendChild(printBlock(b));
          sub.appendChild(printBlock(next));
          buf.push(sub);
          lastSub = sub;
          bi++;
          continue;
        }
        buf.push(printBlock(b));
        lastSub = null;
        var keep = PLAIN[b.t] && next && PLAIN[next.t];
        if (!keep) flush();
      }
      flush();
    });
    items.forEach(function (it) { if (!it.head) sheet.appendChild(it.el); });

    root.appendChild(sheet);
    document.body.classList.add('a4-mode');
    document.body.appendChild(root);
    return { root: root, sheet: sheet, items: items, m: m, s: s, n: n };
  }

  /* pagination : on remplit la page, on deborde -> on ouvre la suivante.
     Aucune question n'est coupee, et un titre de section ne reste pas seul. */
  /* les images doivent etre decodees avant de mesurer / capturer les pages */
  function waitImgs(doc) {
    var imgs = [].slice.call(doc.sheet.querySelectorAll('img'));
    return Promise.all(imgs.map(function (im) {
      if (im.complete && im.naturalWidth) return Promise.resolve();
      return new Promise(function (res) {
        var done = false;
        function fin() { if (!done) { done = true; res(); } }
        im.onload = fin; im.onerror = fin;
        setTimeout(fin, 4000);
      });
    }));
  }

  function paginate(doc) {
    var sheet = doc.sheet;
    /* sur une fiche de lecture, un groupe peut se couper entre l'image et son texte */
    var splitImg = !!(doc.m && doc.m.nomarks);
    sheet.innerHTML = '';

    var pages = [];
    var cur = document.createElement('div');
    cur.className = 'a4-page';
    sheet.appendChild(cur);
    pages.push(cur);

    /* marge de securite (~4 mm) : html2canvas ne doit jamais rogner la fin d'un bloc */
    /* le pied de page est en position absolue : il ne compte pas dans le flux */
    function lastFlow(p) {
      var k = [].slice.call(p.children);
      for (var i = k.length - 1; i >= 0; i--) {
        if (!(k[i].classList && k[i].classList.contains('a4-foot'))) return k[i];
      }
      return null;
    }
    function full(p) {
      var l = lastFlow(p);
      if (!l) return false;
      var pr = p.getBoundingClientRect(), lr = l.getBoundingClientRect();
      return (lr.bottom - pr.top) > p.clientHeight - 15;
    }
    function newPage() {
      var np = document.createElement('div');
      np.className = 'a4-page';
      sheet.appendChild(np);
      pages.push(np);
      cur = np;
    }
    /* un groupe qui ne tient pas peut se couper entre deux « unites »
       (une consigne et ses images restent ensemble) */
    function splitGroup(el) {
      var kids = [].slice.call(el.children), i = 0, moved = 0;
      for (; i < kids.length; i++) {
        cur.appendChild(kids[i]);
        if (full(cur)) {
          /* on le remet a sa place dans le groupe : il ne doit pas se perdre */
          cur.removeChild(kids[i]);
          el.insertBefore(kids[i], kids[i + 1] || null);
          break;
        }
        moved++;
      }
      if (!moved) return false;
      newPage();
      for (; i < kids.length; i++) place({ el: kids[i], head: false });
      return true;
    }

    function place(it) {
      cur.appendChild(it.el);
      if (!full(cur)) return;
      if (cur.children.length > 1) {
        cur.removeChild(it.el);
        if (it.el.classList && it.el.classList.contains('a4-group') && it.el.children.length > 1 &&
            (it.el.querySelector(':scope > .a4-sub') || (splitImg && it.el.querySelector(':scope > .a4-img'))) &&
            splitGroup(it.el)) return;
        newPage();
        place(it);
        return;
      }
      /* le bloc seul est plus haut qu'une page : on le detaille */
      if (it.el.classList && (it.el.classList.contains('a4-group') || it.el.classList.contains('a4-sub')) && it.el.children.length > 1) {
        cur.removeChild(it.el);
        var kids = [].slice.call(it.el.children);
        kids.forEach(function (k) { place({ el: k, head: false }); });
      }
    }
    doc.items.forEach(place);

    /* deux passes liees : un titre de section ne reste pas seul en bas de page,
       et aucune page ne depasse la hauteur utile */
    function moveHeads() {
      var ch = false;
      for (var i = 0; i < pages.length - 1; i++) {
        var p = pages[i], nx = pages[i + 1];
        while (p.children.length > 1) {
          var last = p.lastElementChild;
          if (!last || !last.classList) break;
          var prev = last.previousElementSibling;
          var alone = last.classList.contains('a4-sec');
          var pair = last.classList.contains('a4-note') && prev &&
            prev.classList.contains('a4-sec');
          if (!alone && !pair) break;
          nx.insertBefore(last, nx.firstChild);
          if (pair) nx.insertBefore(prev, nx.firstChild);
          ch = true;
        }
      }
      return ch;
    }
    function bottomOf(p) {
      var l = lastFlow(p);
      if (!l) return 0;
      return l.getBoundingClientRect().bottom - p.getBoundingClientRect().top;
    }
    function repair() {
      var ch = false;
      for (var pi = 0; pi < pages.length; pi++) {
        var pg = pages[pi];
        while (pg.children.length > 1 && bottomOf(pg) > pg.clientHeight - 15) {
          var lastEl = pg.lastElementChild;
          var nx2 = pages[pi + 1];
          if (!nx2) {
            nx2 = document.createElement('div');
            nx2.className = 'a4-page';
            sheet.appendChild(nx2);
            pages.push(nx2);
          }
          nx2.insertBefore(lastEl, nx2.firstChild);
          ch = true;
        }
      }
      return ch;
    }
    for (var rp = 0; rp < 8; rp++) {
      var a = moveHeads(), b = repair();
      if (!a && !b) break;
    }

    /* page vide eventuelle */
    pages = pages.filter(function (p) { return p.children.length > 0; });
    function easternNum(n) {
      return String(n).replace(/[0-9]/g, function (d) { return EASTERN.charAt(+d); });
    }
    pages.forEach(function (p, i) {
      if (i === pages.length - 1) p.classList.add('a4-last');
      /* pied de page discret, chiffres arabes orientaux */
      var ft = document.createElement('div');
      ft.className = 'a4-foot';
      ft.setAttribute('dir', window.RAIDA_LANG === 'fr' ? 'ltr' : 'rtl');
      if (window.RAIDA_LANG === 'fr') { ft.style.direction = 'ltr'; ft.style.textAlign = 'center'; }
      ft.textContent = window.RAIDA_LANG === 'fr' ? ('Page ' + (i + 1) + ' / ' + pages.length)
        : ('\u200Fصفحة\u200F ' + easternNum(i + 1) + ' \u200Fمن\u200F ' + easternNum(pages.length));
      p.appendChild(ft);
    });
    doc.pages = pages;
    return doc;
  }

  function pdfOpts(name) {
    return {
      margin: [15, 15, 15, 15],
      filename: name,
      image: { type: 'jpeg', quality: 0.95 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
  }

  /* html2canvas doit capturer exactement la page (sinon il prend toute la
     largeur de la fenetre et le texte sort de la feuille) */
  function pageCanvasOpts(w, h) {
    return {
      scale: 2, backgroundColor: '#ffffff', logging: false,
      width: w, height: h, windowWidth: w, windowHeight: h,
      x: 0, y: 0, scrollX: 0, scrollY: 0
    };
  }

  /* pont natif Android : RaidaPrint.print(html, nom) ouvre le dialogue
     d'impression du systeme. Sans pont, on retombe sur html2pdf. */
  function printBridge() {
    var b = window.RaidaPrint;
    if (b && typeof b.print === 'function') return b;
    return null;
  }
  function canPrint() { return !!(printBridge() || window.html2pdf); }

  /* les regles .a4-* de la feuille de style, pour un document autonome */
  function a4css() {
    var out = [];
    function grab(rules) {
      [].forEach.call(rules || [], function (r) {
        try {
          if (r.selectorText && (/\.a4-|a4-mode/.test(r.selectorText) ||
              (r.style && r.style.fontFamily))) out.push(r.cssText);
          else if (r.cssRules) grab(r.cssRules);
        } catch (e) { }
      });
    }
    [].forEach.call(document.styleSheets || [], function (ss) {
      try { grab(ss.cssRules); } catch (e) { }
    });
    return out.join('\n');
  }
  /* couleurs de la matiere, reprises telles quelles sur le papier */
  function a4vars() {
    var cs = getComputedStyle(document.documentElement);
    var names = ['--accent', '--accent-soft', '--navy', '--gold', '--line', '--ink', '--muted'];
    return ':root{' + names.map(function (k) {
      var v = (cs.getPropertyValue(k) || '').trim();
      return v ? k + ':' + v : '';
    }).filter(Boolean).join(';') + '}';
  }
  var A4_CSS = ".a4-root{position:static;width:180mm;background:#fff;color:var(--ink,#12203a); direction:rtl;text-align:right;font-family:inherit} .a4-sheet{width:180mm;background:#fff} /* bandeau : celui de l'application, pose sur la feuille */ .a4-head{margin-bottom:2.6mm} .a4-band{display:flex;align-items:center;justify-content:space-between;gap:4mm; background:var(--navy,#0f2a5c);color:#fff;border-radius:3mm;padding:3mm 4mm; border-bottom:1mm solid var(--gold,#f2b705)} .a4-brand{display:flex;align-items:center;gap:2.6mm} .a4-dot{width:8mm;height:8mm;border-radius:2.4mm;background:var(--gold,#f2b705); color:var(--navy,#0f2a5c);font-weight:800;font-size:11pt;display:flex; align-items:center;justify-content:center;flex:none} .a4-brand-t{font-weight:800;font-size:11pt;line-height:1.2} .a4-brand-s{font-size:8pt;opacity:.85} .a4-band-m{text-align:left} .a4-title{font-size:13pt;font-weight:800;line-height:1.25} .a4-sub{font-size:8.5pt;opacity:.9;margin-top:.4mm} .a4-who{display:flex;gap:3mm;align-items:flex-end;margin-top:2.4mm;font-size:9.5pt; background:#fff;border:.3mm solid var(--line,#e6e1d5);border-radius:2.6mm;padding:2mm 3mm} .a4-lab{font-weight:700} .a4-blank{flex:1;border-bottom:.3mm dotted var(--muted,#5c6a82);height:4.6mm;min-width:28mm} .a4-page{width:180mm;height:266mm;overflow:hidden;page-break-after:always;break-after:page;position:relative} .a4-foot{position:absolute;left:0;right:0;bottom:4.5mm;text-align:center;font-size:8pt;color:var(--muted,#5c6a82);direction:rtl;unicode-bidi:isolate} .a4-page.a4-last{page-break-after:auto;break-after:auto} /* titre de section : pastille de couleur comme dans l'application */ .a4-sec{font-size:10.5pt;font-weight:800;margin:2.4mm 0 1.2mm;padding:1.5mm 3mm; background:var(--accent-soft,#e7ecf7);color:var(--accent,#0f2a5c); border-right:1.2mm solid var(--accent,#0f2a5c);border-radius:2mm; page-break-after:avoid;break-after:avoid} /* chaque question : une carte blanche, coins arrondis, filet clair */ .a4-item{background:#fff;border:.3mm solid var(--line,#e6e1d5);border-radius:2.6mm; padding:2.2mm 2.8mm;margin:1.8mm 0;page-break-inside:avoid;break-inside:avoid} .a4-note{font-size:9.5pt;line-height:1.6;margin:1.2mm 0;white-space:pre-line} .a4-note.big{background:var(--accent-soft,#e7ecf7);border-radius:2mm;padding:2mm 2.6mm} .a4-text h3{font-size:11pt;margin:0 0 1.2mm;color:var(--accent,#0f2a5c)} .a4-text p{font-size:9.8pt;line-height:1.85;margin:0;white-space:pre-line;text-align:justify} .a4-art-wrap{margin:1.6mm 0} .a4-art{display:flex;gap:3mm;justify-content:center;margin:1.2mm 0} .a4-art>img{width:38mm;height:38mm;display:block;border-radius:2.4mm;background:transparent} .a4-q{font-size:9.8pt;font-weight:700;line-height:1.6;margin-bottom:1mm} .a4-num{display:inline-flex;width:5.6mm;height:5.6mm;border-radius:1.6mm; background:var(--accent-soft,#e7ecf7);color:var(--accent,#0f2a5c); font-weight:800;font-size:8.5pt;align-items:center;justify-content:center; vertical-align:middle;margin-left:1.4mm} .a4-say{display:inline-flex;align-items:center;justify-content:center;min-width:5.6mm; height:5.6mm;padding:0 1.2mm;border:.3mm solid var(--accent,#0f2a5c);border-radius:1.6mm; color:var(--accent,#0f2a5c);font-size:8pt;vertical-align:middle;margin-right:1.4mm} .a4-opt{display:flex;gap:2mm;align-items:flex-start;font-size:9.8pt;line-height:1.65;margin:.6mm 0} .a4-key{font-weight:800;min-width:4mm;color:var(--accent,#0f2a5c)} .a4-opt-t{flex:1} .a4-box{display:inline-block;width:3.4mm;height:3.4mm;border:.3mm solid var(--muted,#5c6a82); flex:none;margin-top:1.1mm;border-radius:.6mm} .a4-lines{margin:1mm 0 0} .a4-line{height:6.6mm;border-bottom:.28mm dotted var(--muted,#5c6a82)} .a4-cloze{display:flex;gap:3mm;align-items:center;margin:1.2mm 0} .a4-cloze-art{width:24mm;flex:none} .a4-cloze-art>img{width:24mm;height:24mm;display:block;border-radius:2mm;background:transparent} .a4-cloze .sen{font-size:9.8pt;line-height:1.9;flex:1} .a4-blank{display:inline-block;min-width:24mm;border-bottom:.28mm dotted var(--muted,#5c6a82)} .a4-bank{display:flex;gap:2mm;flex-wrap:wrap;margin:1mm 0 1.2mm} .a4-chip{border:.28mm solid var(--accent,#0f2a5c);color:var(--accent,#0f2a5c); border-radius:1.6mm;padding:.5mm 2.2mm;font-size:9.2pt;background:var(--accent-soft,#e7ecf7)} .a4-tiles{display:flex;gap:2mm;flex-wrap:wrap;margin:1mm 0} .a4-tile{border:.28mm solid var(--line,#e6e1d5);border-radius:1.6mm;padding:.7mm 2.4mm;font-size:9.8pt} .a4-hint{font-size:9pt;color:var(--muted,#5c6a82);margin-top:1mm} .a4-tap{display:flex;gap:3mm;justify-content:center;margin:1.2mm 0 0} .a4-tap-cell{width:38mm;text-align:center} .a4-tap-art>img{width:38mm;height:38mm;display:block;object-fit:contain;border-radius:2.4mm;background:transparent} .a4-link{display:flex;gap:6mm;justify-content:space-between;margin:1.2mm 0} .a4-link-col{flex:1} .a4-link-row{font-size:9.8pt;line-height:1.9;display:flex;align-items:center;gap:2mm} .a4-link-row>img{border-radius:1.6mm;background:transparent} .a4-zone{display:flex;align-items:flex-end;gap:2mm;margin:1.6mm 0} .a4-zone-h{font-weight:800;font-size:9.8pt} .a4-zone-line{flex:1;border-bottom:.28mm dotted var(--muted,#5c6a82);height:5mm} .a4-tap-cell .a4-box{margin:1.2mm auto 0;display:block} .a4-list div{font-size:9.8pt;line-height:1.8} .a4-sub{display:block} .a4-pic{margin:1.2mm 0;display:flex;justify-content:center} .a4-shq{display:flex;gap:1.6mm;flex-wrap:wrap;justify-content:center;margin:1.6mm 0;direction:ltr} .a4-shq-cell{width:12mm;height:12mm;border:.3mm solid var(--line,#e6e1d5);border-radius:2.2mm;background:#fff;display:flex;align-items:center;justify-content:center} .a4-shq-cell.a4-shq-ask{border-color:var(--accent,#0f2a5c);color:var(--accent,#0f2a5c);font-weight:800;font-size:13pt} .a4-shq-cell.a4-shq-blank{border-style:dashed;border-color:var(--accent,#0f2a5c);background:var(--accent-soft,#e7ecf7)} .a4-shq-img{display:flex;align-items:center;justify-content:center} .a4-shq-opts{display:flex;gap:4mm;justify-content:center;margin-top:2mm;direction:ltr} .a4-shq-opt{display:flex;flex-direction:column;align-items:center;gap:1mm} .a4-shq-opt .a4-box{margin:0} .a4-op{display:flex;align-items:center;gap:2.5mm;direction:rtl;justify-content:flex-start;margin:1.2mm 0} .a4-op.a4-op2{direction:ltr} .a4-opbox{display:inline-block;width:14mm;height:8.4mm;border:.3mm solid var(--muted,#5c6a82);border-radius:1.8mm;background:#fff} .a4-opbox.a4-opsg{width:8mm} .a4-opbox.a4-opop{width:32mm} .a4-opbox.a4-opans{width:16mm} .a4-opeq{font-weight:800;font-size:11pt} .a4-root.a4-ltr{direction:ltr;text-align:left} .a4-root.a4-ltr .a4-band-m{text-align:right} .a4-root.a4-ltr .a4-foot{direction:ltr} .a4-root.a4-ltr .a4-num{margin-left:0;margin-right:1.4mm} .a4-root.a4-ltr .a4-say{margin-right:0;margin-left:1.4mm} .a4-root.a4-ltr .a4-op{direction:ltr} .a4-root.a4-ltr .a4-opt{flex-direction:row}";
  function sheetHTML(doc) {
    var clone = doc.sheet.cloneNode(true);
    /* la feuille de style de l'application est liee par son chemin relatif :
       le document est ouvert sur la meme base, donc la police et les cartes
       sont exactement celles de l'application. Les regles A4 sont aussi
       recopiees quand le navigateur les laisse lire (http), sans dependre
       de cette lecture (file:// la refuse). */
    var frp = window.RAIDA_LANG === 'fr';
    return '<!DOCTYPE html><html dir="' + (frp ? 'ltr' : 'rtl') + '" lang="' + (frp ? 'fr' : 'ar') + '"><head><meta charset="utf-8">' +
      '<title>' + (doc.m.title || '') + '</title>' +
      '<link rel="stylesheet" href="assets/css/app.css">' +
      '<style>' + a4vars() + A4_CSS + a4css() +
      'html,body{margin:0;padding:0;background:#fff;color:#12203a}' +
      '@page{size:A4;margin:0}' +
      '.a4-root,.a4-sheet{width:210mm}.a4-page{width:210mm;height:297mm;padding:15mm;' +
      'box-sizing:border-box;overflow:hidden;page-break-after:always;break-after:page}' +
      '.a4-page.a4-last{page-break-after:auto;break-after:auto}' +
      'body.a4-mode #app{display:none}' +
      '</style></head><body class="a4-mode">' + clone.outerHTML + '</body></html>';
  }
  function cleanPrint() {
    try { document.querySelector('.a4-root').remove(); } catch (e) { }
    document.body.classList.remove('a4-mode');
  }

  /* construit et pagine la feuille, images comprises */
  function preparePrint(sid, mi) {
    var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    return ready.then(function () {
      var model = stageModels(DATA[sid], S.stage || 1)[mi];
      var svgs = collectSvgs(model);
      return Promise.all(svgs.map(function (x) { return rasterizeSvg(x, 480); })).then(function (pngs) {
        svgs.forEach(function (x, i) { if (pngs[i]) PNG_CACHE[x] = pngs[i]; });
        var doc = buildPrint(sid, mi);
        return waitImgs(doc).then(function () {
          paginate(doc);
          return doc;
        });
      });
    });
  }

  /* un modele «ورقة» s'imprime depuis sa feuille, pas depuis le gabarit A4 :
     la feuille a deja ses pages, son entete et ses lignes d'ecriture. */
  function waraqaSheet(sid, mi) {
    var m = stageModels(DATA[sid], S.stage || 1)[mi];
    if (!m || !m.sections) return null;
    var blk = null, n = 0;
    m.sections.forEach(function (sec) {
      (sec.blocks || []).forEach(function (b) { if (b.t === 'waraqa') { blk = b; n++; } });
    });
    if (!blk || n !== 1) return null;
    var api = (window.RAIDA_WQ || {})[blk.id];
    if (api && api.printDoc) { var d = api.printDoc(); if (d) return d; }
    if (window.RAIDA_TYPES && window.RAIDA_TYPES.waraqaDoc) return window.RAIDA_TYPES.waraqaDoc(blk);
    return null;
  }

  function printModel(sid, mi) {
    if (window.RAIDA_STOP_SPEAK) window.RAIDA_STOP_SPEAK();
    window.RAIDA_LANG = (DATA[sid] && DATA[sid].lang === 'fr') ? 'fr' : 'ar';
    var br = printBridge();
    var wqdoc = waraqaSheet(sid, mi);
    if (br && wqdoc) {
      var m0 = stageModels(DATA[sid], S.stage || 1)[mi];
      var nm = 'raida-' + ((m0 && m0.id) || 'modele') + '.pdf';
      try { br.print(wqdoc, nm); } catch (e) { }
      return Promise.resolve(nm);
    }
    if (!br && !window.html2pdf) {
      note('الطباعة غير متاحة في هذه النسخة.');
      return Promise.resolve(null);
    }
    return preparePrint(sid, mi).then(function (doc) {
      var name = 'raida-' + (doc.m.id || 'modele') + '.pdf';
      if (br) {
        var html = sheetHTML(doc);
        cleanPrint();
        try { br.print(html, name); } catch (e) { }
        return name;
      }
      return runPrint(doc);
    }).catch(function () {
      cleanPrint();
    });
  }

  function runPrint(doc) {
    return Promise.resolve().then(function () {
      var name = 'raida-' + (doc.m.id || 'modele') + '.pdf';
      var first = doc.pages[0];
      var w = first.offsetWidth, h = first.offsetHeight;
      var opts = pdfOpts(name);
      opts.html2canvas = pageCanvasOpts(w, h);

      /* page 1 : html2pdf la pose lui-meme (marge 15 mm, largeur 180 mm) */
      var chain = window.html2pdf().set(opts).from(first).toPdf().get('pdf');
      doc.pages.slice(1).forEach(function (p) {
        chain = chain.then(function (pdf) {
          return window.html2pdf().set(opts).from(p).toCanvas().get('canvas').then(function (c) {
            pdf.addPage();
            pdf.addImage(c.toDataURL('image/jpeg', 0.95), 'JPEG', 15, 15, 180, 266);
            return pdf;
          });
        });
      });
      return chain.then(function (pdf) {
        pdf.save(name);
        cleanPrint();
        return name;
      });
    }).catch(function () {
      cleanPrint();
    });
  }
  window.RAIDA_PRINT = printModel;
  window.RAIDA_PRINT_SHEET = function (sid, mi) {
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    return fontsReady.then(function () {
      var doc = buildPrint(sid, mi);
      return waitImgs(doc).then(function () {
        paginate(doc);
        return { pages: doc.pages.length, sheetWidth: doc.sheet.offsetWidth, pageHeight: doc.pages[0].offsetHeight };
      });
    });
  };
  window.RAIDA_PRINT_CLEAN = cleanPrint;

  function reviewMistakes(sid, mi) {
    var m = S.model;
    app.innerHTML = '';
    header({ back: sPath(S.stage || 1, sid) });
    var hero = el('div', 'hero');
    var fr = !!(DATA[sid] && DATA[sid].lang === 'fr');
    window.RAIDA_LANG = fr ? 'fr' : 'ar';
    hero.appendChild(el('h1', null, (fr ? 'Mes erreurs : ' : 'أخطائي في ') + m.title));
    hero.appendChild(el('p', null, fr ? 'Revois ces questions puis recommence.' : 'راجع هذه الأسئلة ثم أعد المحاولة.'));
    app.appendChild(hero);
    var qnum = 0, shown = 0;
    m.sections.forEach(function (sec) {
      var items = S.live.filter(function (x) {
        return x.sec === sec && isScored(x.b) && x.inst.credit() < 0.999;
      });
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
        /* checkModel a deja pose la correction dans le bloc : on la retire
           pour la remettre une seule fois, avec la reponse de l'eleve */
        [].forEach.call(x.inst.el.querySelectorAll('.fix'), function (o) { o.remove(); });
        body.appendChild(x.inst.el);
        card.appendChild(body);
        var f = x.fixText != null ? x.fixText : x.inst.fix();
        if (f) card.appendChild(el('div', 'fix', f));
        app.appendChild(card);
      });
    });
    if (!shown) app.appendChild(el('div', 'center muted', fr ? 'Aucune erreur ! Score complet. 🎉' : 'لا أخطاء! نتيجة كاملة. 🎉'));
    var bar = el('div', 'bar');
    var again = el('button', 'primary', fr ? '🔄 Recommencer' : '🔄 أعد المحاولة');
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
    var sm = /^s(\d*)$/.exec(parts[0] || '');
    if (parts[0] === 'lvl') { viewLevel(parseInt(parts[1], 10) || 2); return; }
    if (parts[0] === 'stage') { viewStage(parseInt(parts[1], 10) || 1); return; }
    if (sm && parts[1]) {
      S.stage = sm[1] ? parseInt(sm[1], 10) : 1;
      if (parts[2] === 'm' && parts[3] != null) { viewModel(parts[1], parseInt(parts[3], 10)); return; }
      viewSubject(parts[1]); return;
    }
    viewHome();
  }

  window.addEventListener('hashchange', function () {
    S.ans = {};
    route();
  });

  /* ---------- boot ---------- */
  siteLoadVersion();
  var saved = store('raida.theme');
  document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  if (!ORDER.length) {
    app.innerHTML = '<div style="padding:24px;text-align:center">لم تُوجد بيانات. شغّل <b>python3 build/build.py</b> أولا.</div>';
  } else {
    route();
  }
})();
