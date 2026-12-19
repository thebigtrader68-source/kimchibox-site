/* ==========================================================================
   KIMCHIBOX EXPRESS — main.js
   Header state · mobile nav · menu tabs · video modal · gallery lightbox · reveal
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ------------------------------------------------------------------ *
   *  Header: shadow on scroll + scroll-spy on the nav links
   * ------------------------------------------------------------------ */
  var header = $('#site-header');
  var navLinks = $$('.nav-list a[data-nav]');
  var spySections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

    if (!spySections.length) return;
    var probe = window.scrollY + ((header ? header.offsetHeight : 0) + 140);
    var current = spySections[0];
    for (var i = 0; i < spySections.length; i++) {
      if (spySections[i].offsetTop <= probe) current = spySections[i];
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = spySections[spySections.length - 1];
    }
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ------------------------------------------------------------------ *
   *  Mobile navigation
   * ------------------------------------------------------------------ */
  var navToggle = $('.nav-toggle');
  var nav = $('#primary-nav');

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
    $$('.nav-list a', nav).forEach(function (a) {
      a.addEventListener('click', function () { setNav(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1023) setNav(false);
    });
  }

  /* ------------------------------------------------------------------ *
   *  Menu tabs (roving tabindex, arrow keys)
   * ------------------------------------------------------------------ */
  var tabs = $$('.tab-btn');
  var panels = $$('.tab-panel');

  function revealInside(panel) {
    if (!panel) return;
    $$('.reveal', panel).forEach(function (el) { el.classList.add('is-visible'); });
  }

  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    var activePanel = null;
    panels.forEach(function (p) {
      var show = p.id === tab.getAttribute('aria-controls');
      p.hidden = !show;
      if (show) activePanel = p;
    });
    revealInside(activePanel);
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var idx = null;
      if (e.key === 'ArrowRight') idx = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') idx = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') idx = 0;
      else if (e.key === 'End') idx = tabs.length - 1;
      if (idx !== null) {
        e.preventDefault();
        selectTab(tabs[idx], true);
      }
    });
  });

  /* ------------------------------------------------------------------ *
   *  Modals (video modal + image lightbox)
   * ------------------------------------------------------------------ */
  var lastFocus = null;
  var openModalEl = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    openModalEl = modal;
    var focusable = $('[data-close]', modal);
    if (focusable) focusable.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    if (openModalEl === modal) openModalEl = null;
    if (!openModalEl) document.body.classList.remove('no-scroll');
    if (modal.id === 'video-modal') {
      var frame = $('iframe', modal);
      if (frame) frame.src = '';
    }
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  $$('.modal').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal(modal);
    });
    $$('[data-close]', modal).forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(modal); });
    });
  });

  /* Video modal */
  var videoModal = $('#video-modal');
  $$('[data-video-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!videoModal) return;
      var frame = $('iframe', videoModal);
      if (frame) frame.src = frame.getAttribute('data-video-src');
      openModal(videoModal);
    });
  });

  /* Lightbox: gallery items cycle through the whole set; single triggers open alone */
  var lightbox = $('#lightbox');
  var lbImg = $('#lightbox-img');
  var lbCaption = $('#lightbox-caption');
  var lbCount = $('#lightbox-count');
  var lbPrev = $('[data-lb-prev]');
  var lbNext = $('[data-lb-next]');
  var galleryItems = $$('.gallery-item');
  var listItems = [];
  var listIndex = 0;

  function renderLightbox() {
    if (!lightbox || !lbImg || !listItems.length) return;
    var item = listItems[listIndex];
    lbImg.src = item.full;
    lbImg.alt = item.alt || item.caption || '';
    if (lbCaption) lbCaption.textContent = item.caption || '';
    var multiple = listItems.length > 1;
    if (lbPrev) lbPrev.style.display = multiple ? '' : 'none';
    if (lbNext) lbNext.style.display = multiple ? '' : 'none';
    if (lbCount) lbCount.textContent = multiple ? (listIndex + 1) + ' / ' + listItems.length : '';
  }

  function stepLightbox(dir) {
    if (listItems.length < 2) return;
    listIndex = (listIndex + dir + listItems.length) % listItems.length;
    renderLightbox();
  }

  function itemFromTrigger(el) {
    var img = $('img', el);
    return {
      full: el.getAttribute('data-full'),
      caption: el.getAttribute('data-caption') || '',
      alt: img ? img.getAttribute('alt') : ''
    };
  }

  galleryItems.forEach(function (el, i) {
    el.addEventListener('click', function () {
      listItems = galleryItems.map(itemFromTrigger);
      listIndex = i;
      renderLightbox();
      openModal(lightbox);
    });
  });

  $$('[data-lightbox]').forEach(function (el) {
    if (el.classList.contains('gallery-item')) return;
    el.addEventListener('click', function () {
      listItems = [itemFromTrigger(el)];
      listIndex = 0;
      renderLightbox();
      openModal(lightbox);
    });
  });

  if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });

  /* Keyboard: Esc closes, arrows move the lightbox */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (openModalEl) { closeModal(openModalEl); return; }
      setNav(false);
      return;
    }
    if (openModalEl === lightbox) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
    }
    /* Simple focus trap while a modal is open */
    if (openModalEl && e.key === 'Tab') {
      var focusable = $$('button, [href], iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])', openModalEl)
        .filter(function (el) { return el.offsetParent !== null || el.tagName === 'IFRAME'; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------------ *
   *  Reveal on scroll (subtle fade-up; content stays visible without JS)
   * ------------------------------------------------------------------ */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
