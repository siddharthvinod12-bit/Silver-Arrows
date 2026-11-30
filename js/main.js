// Silver Arrows: menu, scroll reveal, photo viewer, contact form, copy buttons, back to top.
// Plain ES5 so it runs on old iPads and phones too.
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  var menuIcon = menuBtn.querySelector('use');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    var icon = open ? '#i-close' : '#i-menu';
    menuIcon.setAttribute('href', icon);
    menuIcon.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', icon); // iOS 12.0/12.1
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) {
    // The tap can land on the number span inside a link, so walk up to the link.
    var el = e.target;
    while (el && el !== menu) { if (el.tagName === 'A') { setMenu(false); return; } el = el.parentNode; }
  });
  // The open menu dims the page. A tap on the dimmed page only closes the menu.
  var nav = document.querySelector('.nav');
  document.addEventListener('click', function (e) {
    if (!menu.classList.contains('open') || menu.contains(e.target) || menuBtn.contains(e.target)) return;
    setMenu(false);
    if (!nav.contains(e.target)) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      each(entries, function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    each(reveals, function (el) { io.observe(el); });
  } else {
    each(reveals, function (el) { el.classList.add('in'); });
  }

  /* ---------- Photo viewer ---------- */
  var box = document.querySelector('.lightbox');
  var boxImg = box.querySelector('img');
  var boxCap = box.querySelector('.lightbox-caption');
  var closeBtn = box.querySelector('.lightbox-close');
  var lastFocus = null;
  function openBox(btn) {
    var img = btn.querySelector('img');
    boxImg.src = img.currentSrc || img.src;
    boxImg.alt = img.alt;
    boxCap.textContent = btn.getAttribute('data-caption') || '';
    lastFocus = btn;
    box.setAttribute('data-open', 'true');
    closeBtn.focus();
  }
  function closeBox() {
    if (box.getAttribute('data-open') !== 'true') return;
    box.setAttribute('data-open', 'false');
    if (lastFocus) lastFocus.focus();
  }
  each(document.querySelectorAll('.g-item'), function (btn) {
    btn.addEventListener('click', function () { openBox(btn); });
  });
  box.addEventListener('click', function (e) { if (e.target !== boxImg) closeBox(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') { closeBox(); setMenu(false); }
  });

  /* ---------- Contact form (Formspree, no page reload) ---------- */
  var form = document.querySelector('.form');
  var note = form.querySelector('.form-note');
  var sendBtn = form.querySelector('button[type="submit"]');
  var label = sendBtn.querySelector('.btn-label');
  var done = form.querySelector('.form-done');
  var INSTAGRAM = '<a href="https://www.instagram.com/silverarrows_srt/" target="_blank" rel="noopener">Instagram @silverarrows_srt</a>';

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var sending = false;           // stops a double tap from sending twice
  var waitingForNetwork = false; // message kept while offline, sent when back online
  var fixNote = false;

  // Each error says how to fix it, not just that something is wrong.
  function fieldProblem(el) {
    var v = el.value.replace(/^\s+|\s+$/g, '');
    if (el.id === 'f-name') return v ? '' : 'Enter your name.';
    if (el.id === 'f-email') {
      if (!v) return 'Enter your email address, so we can reply.';
      return EMAIL_RE.test(v) ? '' : 'Enter a valid email, like name@company.com.';
    }
    if (el.id === 'f-message') return v ? '' : 'Write a short message, for example which package interests you.';
    return '';
  }
  function showProblem(el, msg) {
    var err = document.getElementById(el.id + '-err');
    if (err) err.textContent = msg;
    el.classList.toggle('bad', !!msg);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    var bad = [];
    each(form.querySelectorAll('[required]'), function (el) {
      var msg = fieldProblem(el);
      showProblem(el, msg);
      if (msg) bad.push(el);
    });
    if (bad.length) {
      bad[0].focus();
      note.textContent = bad.length === 1 ? 'Fix the field marked above to send your message.' : 'Fix the ' + bad.length + ' fields marked above to send your message.';
      fixNote = true;
      return;
    }
    if (form.getAttribute('action').indexOf('YOUR_FORM_ID') !== -1) {
      note.innerHTML = 'The form is not switched on yet. Please message us on ' + INSTAGRAM + '.';
      return;
    }
    send();
  });

  function waitForNetwork() {
    waitingForNetwork = true;
    note.textContent = 'You are offline. Your message is safe here and will send as soon as you are back online.';
  }
  window.addEventListener('online', function () { if (waitingForNetwork && !sending) send(); });

  function send() {
    if (navigator.onLine === false) { waitForNetwork(); return; }
    waitingForNetwork = false;
    fixNote = false;
    sending = true;
    sendBtn.classList.add('busy');
    sendBtn.setAttribute('aria-busy', 'true');
    label.textContent = 'Sending…';
    note.textContent = '';
    // On a slow connection, say so instead of leaving people guessing.
    var slow = setTimeout(function () { note.textContent = 'Still sending. Your connection seems slow, please wait.'; }, 8000);
    var data = new FormData(form);
    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) {
          // Show Formspree's own reason when it sends one (for example a blocked email address).
          return res.json().then(function (body) {
            var msg = body && body.errors && body.errors.length ? body.errors.map(function (x) { var f = x.field ? x.field.charAt(0).toUpperCase() + x.field.slice(1) + ' ' : ''; return f + x.message + '.'; }).join(' ') : '';
            throw new Error(msg || String(res.status));
          }, function () { throw new Error(String(res.status)); });
        }
        form.reset();
        lastAuto = '';
        syncPackage();
        note.textContent = '';
        done.hidden = false;
      })
      .catch(function (err) {
        if (navigator.onLine === false) { waitForNetwork(); return; }
        var reason = err && err.message && !/^\d+$/.test(err.message) && err.name !== 'TypeError' ? err.message + ' ' : '';
        note.innerHTML = 'Could not send. ' + reason.replace(/</g, '&lt;') + 'Your message is still here. Press Send again, or message us on ' + INSTAGRAM + '.';
      })
      .then(function () {
        clearTimeout(slow);
        sending = false;
        sendBtn.classList.remove('busy');
        sendBtn.removeAttribute('aria-busy');
        label.textContent = 'Send message';
      });
  }

  form.addEventListener('input', function (e) {
    var el = e.target;
    if (el.classList && el.classList.contains('bad')) showProblem(el, '');
    if (fixNote && !form.querySelector('.bad')) { note.textContent = ''; fixNote = false; }
  });
  // Check a filled-in field when the visitor leaves it, e.g. a mistyped email.
  form.addEventListener('focusout', function (e) {
    var el = e.target;
    if (el.hasAttribute && el.hasAttribute('required') && el.value) showProblem(el, fieldProblem(el));
  });

  /* ---------- Package buttons fill in the form (no pop-up) ---------- */
  var pkgField = document.getElementById('f-package');
  var msgField = document.getElementById('f-message');
  var pkgButtons = document.querySelectorAll('[data-package]');
  var lastAuto = '';
  function autoText(pkg) {
    if (!pkg) return '';
    if (pkg === 'Parts or services') return 'Hi Silver Arrows, we would like to support the team with parts or services. Please tell us what you need.';
    return 'Hi Silver Arrows, we are interested in the ' + pkg + ' package. Please send us the details.';
  }
  // The chosen package gets a white border on its card and a check mark on its button.
  function syncPackage() {
    each(pkgButtons, function (btn) {
      var pkg = btn.getAttribute('data-package');
      var on = pkg === pkgField.value;
      if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
      btn.parentNode.classList.toggle('is-chosen', on);
      btn.innerHTML = on
        ? '<svg class="ic" aria-hidden="true"><use href="#i-check" xlink:href="#i-check"/></svg>Selected<span class="sr-only">: ' + pkg.split(' (')[0] + ' package</span>'
        : btn.getAttribute('data-label');
    });
  }
  function useAutoText(pkg) {
    if (!msgField.value || msgField.value === lastAuto) {
      lastAuto = autoText(pkg);
      msgField.value = lastAuto;
      if (lastAuto) showProblem(msgField, '');
    }
  }
  each(pkgButtons, function (btn) {
    btn.addEventListener('click', function () {
      pkgField.value = btn.getAttribute('data-package');
      syncPackage();
      useAutoText(pkgField.value);
    });
  });
  pkgField.addEventListener('change', function () { syncPackage(); useAutoText(pkgField.value); });

  /* ---------- Copy to clipboard (with a fallback for older phones) ---------- */
  var srStatus = document.getElementById('sr-status');
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'absolute'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  each(document.querySelectorAll('.copy-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      function done(ok) {
        var msg = ok ? 'Copied' : 'Press and hold to copy';
        btn.textContent = msg;
        btn.classList.toggle('done', ok);
        if (srStatus) srStatus.textContent = ok ? text + ' copied' : 'Could not copy. ' + msg + '.';
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1800);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
  });

  /* ---------- Back to top: shows after one screen of scrolling ---------- */
  var toTop = document.querySelector('.to-top');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      toTop.classList.toggle('show', window.pageYOffset > window.innerHeight);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Printing: open every FAQ answer, then restore ---------- */
  var openedForPrint = [];
  window.addEventListener('beforeprint', function () {
    each(document.querySelectorAll('.faq details:not([open])'), function (d) { d.setAttribute('open', ''); openedForPrint.push(d); });
  });
  window.addEventListener('afterprint', function () {
    each(openedForPrint, function (d) { d.removeAttribute('open'); });
    openedForPrint = [];
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
