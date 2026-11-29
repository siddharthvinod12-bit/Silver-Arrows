// Silver Arrows — menu, scroll reveal, photo viewer, prospectus check, contact form.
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
    menuIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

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

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    each(form.querySelectorAll('input, textarea'), function (el) {
      el.classList.remove('bad');
      if (el.willValidate && !el.checkValidity()) bad.push(el);
    });
    if (bad.length) {
      each(bad, function (el) { el.classList.add('bad'); });
      bad[0].focus();
      note.textContent = 'Please add your name, a valid email and a message.';
      return;
    }
    if (form.getAttribute('action').indexOf('YOUR_FORM_ID') !== -1) {
      note.innerHTML = 'The form is not switched on yet. Please message us on ' + INSTAGRAM + '.';
      return;
    }
    sendBtn.classList.add('busy');
    label.textContent = 'Sending…';
    note.textContent = '';
    var data = new FormData(form);
    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        done.hidden = false;
      })
      .catch(function () {
        note.innerHTML = 'Could not send. Please message us on ' + INSTAGRAM + '.';
      })
      .then(function () {
        sendBtn.classList.remove('busy');
        label.textContent = 'Send message';
      });
  });
  form.addEventListener('input', function (e) { if (e.target.classList) e.target.classList.remove('bad'); });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
