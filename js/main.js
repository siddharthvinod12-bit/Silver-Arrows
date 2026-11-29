// Silver Arrows — menu, gallery, lightbox, scroll reveal, contact form.
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  /* ---------- Gallery carousel ---------- */
  var gallery = document.querySelector('.gallery');
  var prev = document.querySelector('.chip-btn[data-dir="-1"]');
  var next = document.querySelector('.chip-btn[data-dir="1"]');
  function updateGallery() {
    var max = gallery.scrollWidth - gallery.clientWidth - 2;
    var x = gallery.scrollLeft;
    gallery.classList.toggle('mid', x > 2 && x < max);
    gallery.classList.toggle('end', x >= max);
    prev.disabled = x <= 2;
    next.disabled = x >= max;
  }
  [prev, next].forEach(function (b) {
    b.addEventListener('click', function () {
      var item = gallery.querySelector('.g-item');
      var stepPx = item.getBoundingClientRect().width + 14;
      gallery.scrollBy({ left: stepPx * Number(b.dataset.dir), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });
  gallery.addEventListener('scroll', updateGallery, { passive: true });
  window.addEventListener('resize', updateGallery);
  updateGallery();

  /* ---------- Lightbox: grows from the photo you tapped ---------- */
  var box = document.querySelector('.lightbox');
  var boxFig = box.querySelector('figure');
  var boxImg = box.querySelector('img');
  var boxCap = box.querySelector('.lightbox-caption');
  var closeBtn = box.querySelector('.lightbox-close');
  var lastFocus = null;

  function openBox(btn) {
    var img = btn.querySelector('img');
    var r = btn.getBoundingClientRect();
    // Origin = centre of the tapped photo, relative to the viewport centre.
    var ox = r.left + r.width / 2 - window.innerWidth / 2;
    var oy = r.top + r.height / 2 - window.innerHeight / 2;
    boxFig.style.transformOrigin = 'calc(50% + ' + ox + 'px) calc(50% + ' + oy + 'px)';
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    boxCap.textContent = btn.dataset.caption || '';
    lastFocus = btn;
    box.dataset.open = 'true';
    closeBtn.focus();
  }
  function closeBox() {
    if (box.dataset.open !== 'true') return;
    box.dataset.open = 'false';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.querySelectorAll('.g-item').forEach(function (btn) {
    btn.addEventListener('click', function () { openBox(btn); });
  });
  box.addEventListener('click', function (e) { if (e.target !== boxImg) closeBox(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); } });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeBox();
    setMenu(false);
  });

  /* ---------- Word-by-word headline reveal ---------- */
  // Section headlines fade in one word at a time. Screen readers get the full
  // heading from aria-label. Skipped entirely when reduced motion is on.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.querySelectorAll('h2.reveal').forEach(function (h) {
      h.setAttribute('aria-label', (h.innerText || h.textContent).replace(/\s+/g, ' ').trim());
      var n = 0;
      Array.prototype.slice.call(h.childNodes).forEach(function (node) {
        if (node.nodeType !== 3) return;               // keep <br> and other elements
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement('span');
          w.className = 'w';
          w.setAttribute('aria-hidden', 'true');
          w.style.setProperty('--wi', n++);
          w.textContent = part;
          frag.appendChild(w);
        });
        h.replaceChild(frag, node);
      });
      h.classList.remove('reveal');
      h.classList.add('words', 'reveal-words');
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal, .reveal-words');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Sponsor logo marquee ---------- */
  // Turns on by itself once 4 or more real logos (<img>) are in the row.
  var logosWrap = document.querySelector('.logos-wrap');
  var logoRow = logosWrap.querySelector('.logos');
  var realLogos = logoRow.querySelectorAll('.logo-slot img').length;
  if (realLogos >= 4 && !reduceMotion) {
    var toggle = logosWrap.querySelector('.marquee-toggle');
    Array.prototype.slice.call(logoRow.children).forEach(function (slot) {
      var copy = slot.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');          // the copy is only for the loop
      copy.querySelectorAll('img').forEach(function (img) { img.alt = ''; });
      logoRow.appendChild(copy);
    });
    logoRow.style.setProperty('--marquee-time', (realLogos * 5) + 's');
    logosWrap.classList.add('is-marquee');
    toggle.hidden = false;
    toggle.setAttribute('aria-pressed', 'false');
    toggle.addEventListener('click', function () {
      var paused = logosWrap.classList.toggle('is-paused');
      toggle.setAttribute('aria-pressed', paused);
      toggle.setAttribute('aria-label', paused ? 'Play sponsor logos' : 'Pause sponsor logos');
    });
  }

  /* ---------- Contact form (Formspree, no page reload) ---------- */
  var form = document.querySelector('.form');
  var note = form.querySelector('.form-note');
  var sendBtn = form.querySelector('button[type="submit"]');
  var label = sendBtn.querySelector('.btn-label');
  var done = form.querySelector('.form-done');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Array.prototype.filter.call(form.elements, function (el) {
      return el.willValidate && !el.checkValidity();
    });
    form.querySelectorAll('.bad').forEach(function (el) { el.classList.remove('bad'); });
    if (bad.length) {
      bad.forEach(function (el) { void el.offsetWidth; el.classList.add('bad'); });
      bad[0].focus();
      note.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }
    if (/\[|%5B/.test(form.getAttribute('action'))) {
      note.textContent = 'Form not set up yet. Please email us instead.';
      return;
    }
    // Respond at once (under 100 ms), then wait for the network.
    sendBtn.classList.add('busy');
    label.textContent = 'Sending';
    note.textContent = '';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      form.reset();
      done.hidden = false;
    }).catch(function () {
      note.textContent = 'Could not send. Please email us instead.';
    }).finally(function () {
      sendBtn.classList.remove('busy');
      label.textContent = 'Send message';
    });
  });
  form.addEventListener('input', function (e) { e.target.classList.remove('bad'); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
