(function () {
  'use strict';
  var R = window.RAIDA_TYPES;
  if (!R) return;

  /* ---------- ورقة A4 لنموذج مضمّن ----------
     الصفحة المضمّنة كتسجّل ورقتها (window.RAIDA_A4) وكتجاوب على
     {raida:'a4req'} بـ {raida:'a4res', html, name}. التطبيق كيعطي
     النتيجة للجسر الأصلي RaidaPrint.print(html, name). */
  var seq = 0, waiters = {};

  /* الإطار كياخد طول المحتوى: الصفحة المضمّنة كتصيفط ارتفاعها،
     فما كيكونش سكرول داخل سكرول، والشاشة كتستغل كاملة. */
  var frames = [];

  function fitHeight(src, h) {
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (f.contentWindow === src) {
        var hh = Math.max(320, Math.round(h));
        if (f.style.height !== hh + 'px') f.style.height = hh + 'px';
        return;
      }
    }
  }

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d) return;
    if (d.raida === 'h') { fitHeight(e.source, d.h); return; }
    if (d.raida !== 'a4res') return;
    var w = waiters[d.rid];
    if (!w) return;
    delete waiters[d.rid];
    clearTimeout(w.timer);
    w.cb(d);
  });

  function ask(frame, cb) {
    var rid = 'a4-' + (++seq) + '-' + Date.now();
    var settled = false;
    waiters[rid] = {
      cb: function (d) { settled = true; cb(d); },
      timer: setTimeout(function () {
        if (settled) return;
        delete waiters[rid];
        cb({ ok: false, reason: 'timeout' });
      }, 8000)
    };
    try {
      frame.contentWindow.postMessage({ raida: 'a4req', rid: rid }, '*');
    } catch (e) {
      delete waiters[rid];
      cb({ ok: false, reason: 'post' });
    }
  }

  function sendToPrint(html, name) {
    var br = window.RaidaPrint;
    if (br && typeof br.print === 'function') {
      try { br.print(html, name); return true; } catch (e) { }
    }
    var w = null;
    try { w = window.open('', '_blank'); } catch (e) { }
    if (w && w.document) {
      try {
        w.document.open();
        w.document.write(html);
        w.document.close();
        setTimeout(function () { try { w.focus(); w.print(); } catch (e) { } }, 400);
        return true;
      } catch (e) { }
    }
    return false;
  }

  R.embed = function (b) {
    var wrap = document.createElement('div');
    wrap.className = 'embed-wrap';

    /* شريط رقيق واحد: عنوان النموذج + زر الطبع. ماشي كارت داخل كارت. */
    var bar = document.createElement('div');
    bar.className = 'embed-bar';
    var note = document.createElement('span');
    note.className = 'embed-note';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'embed-print';
    btn.textContent = '🖨️ طبع A4';
    bar.appendChild(note);
    bar.appendChild(btn);

    var frame = document.createElement('iframe');
    frame.className = 'embed-frame';
    frame.setAttribute('loading', 'eager');
    frame.setAttribute('scrolling', 'no');
    frame.src = b.src;
    frames.push(frame);
    /* احتياط: كان ما وصلش الارتفاع من الصفحة، نقيسو من داخل الإطار */
    frame.onload = function () {
      try {
        var doc = frame.contentDocument;
        if (!doc) return;
        var h = Math.max(doc.documentElement.scrollHeight || 0, doc.body ? doc.body.scrollHeight : 0);
        if (h > 200) fitHeight(frame.contentWindow, h);
      } catch (e) { }
    };

    btn.onclick = function () {
      btn.disabled = true;
      note.textContent = '… جاري تحضير الورقة';
      ask(frame, function (d) {
        btn.disabled = false;
        if (d && d.ok && d.html) {
          note.textContent = '';
          if (!sendToPrint(d.html, d.name || 'raida-niveau3.pdf')) {
            note.textContent = 'الطباعة غير متاحة في هذه النسخة.';
          }
        } else {
          note.textContent = 'تعذر تحضير الورقة. أعد المحاولة.';
        }
      });
    };

    wrap.appendChild(bar);
    wrap.appendChild(frame);

    /* شريط واحد رقيق: زر الطبع كيمشي حدا زر الصوت فصف الرأس، والبار كيتخبى */
    setTimeout(function () {
      try {
        var card = wrap.closest ? wrap.closest('.q-card') : null;
        var head = card ? card.querySelector('.q-head') : null;
        if (head && head.querySelector('.q-say')) {
          head.classList.add('embed-head');
          head.appendChild(note);
          head.appendChild(btn);
          bar.parentNode && bar.parentNode.removeChild(bar);
        }
      } catch (e) { }
    }, 0);

    return {
      el: wrap,
      credit: function () { return 0; },
      answered: function () { return false; },
      mark: function () {},
      fix: function () { return ''; }
    };
  };
})();
