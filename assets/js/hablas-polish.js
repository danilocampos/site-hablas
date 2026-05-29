/* =============================================
   Hablas — Polish JS
   Scroll reveal, magnetic CTA, tilt cards,
   header on scroll, hero parallax, smooth anchors.
   ============================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Scroll Reveal ----------
  function setupReveal() {
    var selectors = [
      '.banner-content-wrap > *',
      '.single-service-box',
      '.about-thumb',
      '.about-autor-box',
      '.single-about-box',
      '.why-choose-wrapper',
      '.why-choose-box > *',
      '.project-box-item',
      '.working-process-box',
      '.single-testi-box',
      '.testimonial-wrapper',
      '.hablas-pricing-card',
      '.hablas-integrations-copy > *',
      '.hablas-integrations-marquee',
      '.footer-top-section > .row > *',
      '.main-footer-section .footer-widget-content',
      '.sec-title'
    ];
    var nodes = document.querySelectorAll(selectors.join(','));
    nodes.forEach(function (el, i) {
      el.classList.add('hp-reveal');
      // small stagger within parents
      var parent = el.parentElement;
      if (parent) {
        var siblings = Array.prototype.filter.call(parent.children, function (c) { return c.classList.contains('hp-reveal'); });
        var idx = siblings.indexOf(el);
        if (idx >= 0 && idx <= 4) el.setAttribute('data-hp-delay', String(idx));
      }
    });

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach(function (el) { io.observe(el); });
  }

  // ---------- Header scroll state ----------
  function setupHeader() {
    var threshold = 40;
    function update() {
      if (window.scrollY > threshold) {
        document.body.classList.add('hp-header-scrolled');
      } else {
        document.body.classList.remove('hp-header-scrolled');
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ---------- Cursor-aware glow on cards ----------
  function setupCardGlow() {
    var cards = document.querySelectorAll('.single-service-box, .hablas-login-btn');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width) * 100;
        var y = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });
    });
  }

  // ---------- Magnetic buttons ----------
  function setupMagnetic() {
    if (reduce) return;
    var magnets = document.querySelectorAll(
      '.banner-btn a, .hablas-login-btn, .technet-button a, .hablas-plan-btn-dark, .footer-circle .circle-icon a'
    );
    magnets.forEach(function (el) {
      var strength = 14;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + (x / r.width) * strength + 'px, ' + (y / r.height) * strength + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  // ---------- Tilt on service cards ----------
  function setupTilt() {
    if (reduce) return;
    var cards = document.querySelectorAll('.single-service-box, .hablas-pricing-card');
    cards.forEach(function (card) {
      var inner = card.querySelector('.service-content, .hablas-pricing-header') || card;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (py - 0.5) * -3;
        var ry = (px - 0.5) * 3;
        card.style.transform = 'translateY(-6px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
        card.style.transformStyle = 'preserve-3d';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  // ---------- Hero parallax ----------
  function setupHeroParallax() {
    if (reduce) return;
    var hero = document.querySelector('.banner-section-one');
    if (!hero) return;
    var thumb = hero.querySelector('.hero__thumb');
    var shape = hero.querySelector('.banner-shape2');
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      if (thumb) thumb.style.transform = 'translate(' + x * 14 + 'px,' + y * 10 + 'px)';
      if (shape) shape.style.transform = 'translate(' + x * -22 + 'px,' + y * -16 + 'px)';
    });
    hero.addEventListener('mouseleave', function () {
      if (thumb) thumb.style.transform = '';
      if (shape) shape.style.transform = '';
    });
  }

  // ---------- Smooth scroll anchors with offset ----------
  function setupAnchors() {
    var links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var headerH = 90;
        var top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  // ---------- Animated counters ----------
  function setupCounters() {
    var counters = document.querySelectorAll('.counter, .since-title h4 span');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var raw = (el.textContent || '').trim().replace(/[^0-9]/g, '');
        var target = parseInt(raw, 10);
        if (!target || target < 2) { io.unobserve(el); return; }
        var dur = 1400;
        var start = performance.now();
        function step(now) {
          var t = Math.min(1, (now - start) / dur);
          // easeOutCubic
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased);
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  }

  // ---------- Inject floating WhatsApp CTA ----------
  function setupFloatingCta() {
    if (document.querySelector('.hp-whatsapp-floating')) return;
    var url = 'https://api.whatsapp.com/send/?phone=553432396459&text=' +
      encodeURIComponent('Olá, vim da página hablas.chat e gostaria de saber mais!');
    var a = document.createElement('a');
    a.className = 'hp-whatsapp-floating';
    a.setAttribute('href', url);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
    a.setAttribute('aria-label', 'Falar no WhatsApp');
    a.innerHTML =
      '<span class="hp-tooltip">Bate-papo no WhatsApp 👋</span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.11 4.92A9.93 9.93 0 0 0 12.06 2C6.55 2 2.07 6.48 2.07 12c0 1.74.45 3.45 1.32 4.95L2 22l5.18-1.36a9.93 9.93 0 0 0 4.88 1.27h.01c5.51 0 9.99-4.48 9.99-10 0-2.67-1.04-5.18-2.95-7.08zM12.06 20.2h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.07.8.82-3-.2-.31a8.16 8.16 0 0 1-1.26-4.37c0-4.51 3.68-8.19 8.21-8.19 2.19 0 4.25.85 5.8 2.4a8.13 8.13 0 0 1 2.4 5.79c0 4.52-3.68 8.2-8.21 8.2zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.55.12.16 1.72 2.63 4.17 3.69.58.25 1.04.4 1.39.51.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28z"/></svg>';
    document.body.appendChild(a);
  }

  // ---------- Inject live activity badge in hero ----------
  function setupLiveBadge() {
    var titleWrap = document.querySelector('.banner-section-one .banner-title');
    if (!titleWrap) return;
    if (titleWrap.previousElementSibling && titleWrap.previousElementSibling.classList.contains('hp-live-badge')) return;
    var badge = document.createElement('div');
    badge.className = 'hp-live-badge';
    badge.innerHTML = '<span class="hp-dot"></span><span class="hp-live-text">100+ empresas vendendo agora no WhatsApp</span>';
    titleWrap.parentNode.insertBefore(badge, titleWrap);
  }

  // ---------- Pricing toggle hint (subtle) ----------
  function setupPricingHint() {
    // Mark the featured plan with an entrance pulse on first view
    var featured = document.querySelector('.hablas-pricing-featured');
    if (!featured || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          featured.animate(
            [
              { transform: 'translateY(0) scale(1)' },
              { transform: 'translateY(-6px) scale(1.015)' },
              { transform: 'translateY(0) scale(1)' }
            ],
            { duration: 900, easing: 'cubic-bezier(.22,.61,.36,1)' }
          );
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(featured);
  }

  // ---------- Init ----------
  function init() {
    setupReveal();
    setupHeader();
    setupCardGlow();
    setupMagnetic();
    // Tilt is intentionally subtle, but disable on touch devices
    if (!('ontouchstart' in window)) setupTilt();
    setupHeroParallax();
    setupAnchors();
    setupCounters();
    setupFloatingCta();
    setupLiveBadge();
    setupPricingHint();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
