/* ==========================================================
   ECO CAR WASH — interactions
   ========================================================== */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rtl = function () { return document.documentElement.dir === 'rtl'; };

  /* ---------- 1. INTRO ---------- */
  var intro = $('#intro');
  function dropIntro() {
    if (!intro || intro.classList.contains('gone')) return;
    intro.classList.add('gone');
    setTimeout(function () { if (intro.parentNode) intro.remove(); }, 850);
  }
  window.addEventListener('load', function () { setTimeout(dropIntro, reduced ? 0 : 1150); });
  setTimeout(dropIntro, 4500);                       // failsafe

  /* ---------- 2. LANGUAGE (Arabic default) ---------- */
  var langBtn = $('#langBtn');
  var nodes = $$('[data-en]');

  function applyLang(lang, persist) {
    var ar = lang === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir  = ar ? 'rtl' : 'ltr';
    nodes.forEach(function (el) {
      var v = el.getAttribute(ar ? 'data-ar' : 'data-en');
      if (v != null) el.innerHTML = v;
    });
    if (langBtn) {
      $('.lang__a', langBtn).textContent = ar ? 'ع' : 'EN';
      $('.lang__b', langBtn).textContent = ar ? 'EN' : 'ع';
    }
    if (persist) { try { localStorage.setItem('eco-lang', lang); } catch (e) {} }
    buildStrip();
    buildWalls();
    frame();
  }
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(document.documentElement.lang === 'ar' ? 'en' : 'ar', true);
    });
  }

  /* ---------- 3. TICKER ---------- */
  var strip = $('#stripT'), stripHTML = strip ? strip.innerHTML : '';
  function buildStrip() {
    if (!strip) return;
    strip.innerHTML = stripHTML;
    var ar = document.documentElement.lang === 'ar';
    $$('[data-en]', strip).forEach(function (el) {
      var v = el.getAttribute(ar ? 'data-ar' : 'data-en');
      if (v != null) el.innerHTML = v;
    });
    strip.innerHTML = strip.innerHTML + strip.innerHTML;
  }
  buildStrip();

  /* ---------- 4. NAV / PROGRESS / DOCK ---------- */
  var nav = $('#nav'), prog = $('#prog i'), dock = $('.dock');
  function chrome() {
    var y = window.scrollY;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('stuck', y > 36);
    if (dock) dock.classList.toggle('up', y > window.innerHeight * 0.7);
  }

  var burger = $('#burger'), links = $('#navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.classList.toggle('on', open);
      document.body.classList.toggle('lock', open);
    });
    $$('a', links).forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        burger.classList.remove('on');
        document.body.classList.remove('lock');
      });
    });
  }

  /* ---------- 5. REVEALS (scroll-driven, one-way) ---------- */
  var pending = $$('.rv');
  if (reduced) { pending.forEach(function (el) { el.classList.add('in'); }); pending = []; }
  function reveals() {
    if (!pending.length) return;
    var vh = window.innerHeight;
    pending = pending.filter(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.9) { el.classList.add('in'); return false; }
      return true;
    });
  }

  /* ---------- 6. COUNTERS ---------- */
  function fmt(n, dec, comma, suffix) {
    var s = n.toFixed(dec);
    if (comma) s = Number(s).toLocaleString('en-US');
    return s + (suffix || '');
  }
  function final(el) {
    el.textContent = fmt(parseFloat(el.getAttribute('data-count')),
      parseInt(el.getAttribute('data-dec') || '0', 10),
      el.getAttribute('data-comma'), el.getAttribute('data-suffix'));
  }
  function run(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var comma = el.getAttribute('data-comma'), suffix = el.getAttribute('data-suffix');
    var t0 = null, dur = 1600;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)), dec, comma, suffix);
      if (p < 1) requestAnimationFrame(tick); else final(el);
    }
    requestAnimationFrame(tick);
  }
  var counters = $$('[data-count]');
  if (reduced) { counters.forEach(final); counters = []; }
  function nums() {
    if (!counters.length) return;
    var vh = window.innerHeight;
    counters = counters.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.88) { if (r.bottom < 0) final(el); else run(el); return false; }
      return true;
    });
  }

  /* ---------- 7. PINNED HORIZONTAL SCROLL ---------- */
  var hz = $('#how'), hzTrack = $('#hzTrack'), hzBar = $('#hzBar');
  function horizontal() {
    if (!hz || !hzTrack || window.innerWidth <= 900) return;
    var r = hz.getBoundingClientRect();
    var span = hz.offsetHeight - window.innerHeight;
    if (span <= 0) return;
    var p = Math.max(0, Math.min(1, -r.top / span));
    var travel = hzTrack.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(hzTrack).paddingLeft) * 2;
    if (travel < 0) travel = 0;
    hzTrack.style.transform = 'translate3d(' + ((rtl() ? 1 : -1) * p * travel) + 'px,0,0)';
    if (hzBar) hzBar.style.width = (p * 100) + '%';
  }

  /* ---------- 8. PARALLAX ---------- */
  var pars = $$('[data-par]');
  function parallax() {
    if (reduced) return;
    pars.forEach(function (el) {
      var b = el.getBoundingClientRect();
      if (b.bottom < -200 || b.top > window.innerHeight + 200) return;
      var off = (b.top + b.height / 2 - window.innerHeight / 2) * parseFloat(el.getAttribute('data-par'));
      el.style.transform = 'translate3d(0,' + (-off) + 'px,0)';
    });
  }

  /* ---------- 9. MASTER SCROLL FRAME ---------- */
  var queued = false;
  function frame() { chrome(); reveals(); nums(); horizontal(); parallax(); queued = false; }
  window.addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(frame); }
  }, { passive: true });
  window.addEventListener('resize', frame);
  window.addEventListener('load', frame);
  setTimeout(frame, 120);

  /* ---------- 10. REVIEW WALLS (infinite vertical drift) ---------- */
  var wallHTML = $$('#walls .wall__t').map(function (t) { return t.innerHTML; });
  function buildWalls() {
    if (reduced) return;
    $$('#walls .wall').forEach(function (wall, i) {
      var track = $('.wall__t', wall);
      if (!track) return;
      track.innerHTML = wallHTML[i] + wallHTML[i];      // duplicate for seamless loop
      var half = track.scrollHeight / 2;
      if (!half) return;
      var dir = parseFloat(wall.getAttribute('data-speed')) || 1;
      var speed = 26 + i * 6;                           // seconds per full cycle
      track.style.animation = 'none';
      void track.offsetWidth;
      track.animate(
        dir > 0
          ? [{ transform: 'translateY(0)' }, { transform: 'translateY(-' + half + 'px)' }]
          : [{ transform: 'translateY(-' + half + 'px)' }, { transform: 'translateY(0)' }],
        { duration: speed * 1000, iterations: Infinity, easing: 'linear' }
      );
    });
  }
  window.addEventListener('load', buildWalls);
  buildWalls();

  /* ---------- 11. MAGNETIC BUTTONS ---------- */
  if (!reduced && window.matchMedia('(hover:hover)').matches) {
    $$('[data-mag]').forEach(function (el) {
      var raf = null, tx = 0, ty = 0, cx = 0, cy = 0;
      function loop() {
        cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
        el.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0)';
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(loop);
        else { el.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)'; raf = null; }
      }
      function kick() { if (!raf) raf = requestAnimationFrame(loop); }
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.28;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.4;
        kick();
      });
      el.addEventListener('pointerleave', function () { tx = 0; ty = 0; kick(); });
    });
  }

  /* ---------- 12. LIGHTBOX ---------- */
  var box = $('#box'), boxImg = $('#boxImg');
  var shots = $$('#grid .g img');
  var at = 0;
  function open(i) {
    at = (i + shots.length) % shots.length;
    boxImg.src = shots[at].src; boxImg.alt = shots[at].alt;
    box.classList.add('on'); document.body.classList.add('lock');
  }
  function close() { box.classList.remove('on'); document.body.classList.remove('lock'); }
  shots.forEach(function (img, i) {
    img.parentElement.addEventListener('click', function () { open(i); });
  });
  if (box) {
    $('#boxX').addEventListener('click', close);
    $('#boxP').addEventListener('click', function (e) { e.stopPropagation(); open(at - 1); });
    $('#boxN').addEventListener('click', function (e) { e.stopPropagation(); open(at + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') open(at + 1);
      if (e.key === 'ArrowLeft')  open(at - 1);
    });
  }

  /* ---------- 13. BOOT ---------- */
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  var saved = null;
  try { saved = localStorage.getItem('eco-lang'); } catch (e) {}
  applyLang(saved === 'en' ? 'en' : 'ar');
})();
