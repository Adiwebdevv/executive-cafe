/* Executive Café — script.js */

(function () {
  'use strict';

  /* ─── LOADER ──────────────────────────────────────────── */
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('gone');
      setTimeout(() => loader.remove(), 700);
    }, 2000);
  });

  setTimeout(() => loader && loader.classList.add('gone'), 4500);


  /* ─── NAVBAR ──────────────────────────────────────────── */
  const nav = document.getElementById('nav');

  function checkNav() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', checkNav, { passive: true });
  checkNav();


  /* ─── BURGER ──────────────────────────────────────────── */
  const burger  = document.getElementById('burger');
  const mobMenu = document.getElementById('mobMenu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mob-link').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobMenu.classList.remove('open');
    });
  });

  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) {
      burger.classList.remove('open');
      mobMenu.classList.remove('open');
    }
  });


  /* ─── SMOOTH SCROLL ───────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const el = document.querySelector(a.getAttribute('href'));
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
    });
  });


  /* ─── SCROLL REVEAL ───────────────────────────────────── */
  const revels = document.querySelectorAll('.sr-up, .sr-left, .sr-right, .sr-fade');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revels.forEach(el => {
    if (!el.closest('.hero')) obs.observe(el);
  });

  // Stagger hero reveals after loader
  setTimeout(() => {
    const heroRevels = document.querySelectorAll('.hero .sr-fade, .hero .sr-up');
    heroRevels.forEach((el, i) => {
      setTimeout(() => el.classList.add('in'), i * 180 + 100);
    });
  }, 2100);


  /* ─── HERO PARALLAX ───────────────────────────────────── */
  const heroImg = document.querySelector('.hero-img img');
  function parallaxHero() {
    if (heroImg) {
      heroImg.style.transform = `scale(1.06) translateY(${window.scrollY * 0.22}px)`;
    }
  }
  window.addEventListener('scroll', parallaxHero, { passive: true });


  /* ─── MENU TABS ───────────────────────────────────────── */
  const tabs  = document.querySelectorAll('.mtab');
  const grids = document.querySelectorAll('.menu-grid');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-tab');

      tabs.forEach(t => t.classList.remove('active'));
      grids.forEach(g => {
        g.classList.remove('active');
        g.style.animation = '';
      });

      tab.classList.add('active');
      const target = document.getElementById(id);
      if (target) {
        target.classList.add('active');
        target.style.animation = 'fadeIn .35s ease forwards';

        // Re-run scroll reveal on newly shown cards
        target.querySelectorAll('.sr-up').forEach((el, i) => {
          el.classList.remove('in');
          el.style.transitionDelay = `${i * 0.1}s`;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => el.classList.add('in'));
          });
        });
      }
    });
  });

  // Inject fadeIn for tab switch
  const s = document.createElement('style');
  s.textContent = '@keyframes fadeIn{from{opacity:0}to{opacity:1}} @keyframes shakeX{0%,100%{transform:none}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}';
  document.head.appendChild(s);


  /* ─── TESTIMONIAL SLIDER ──────────────────────────────── */
  const ttrack = document.getElementById('ttrack');
  const tdots  = document.getElementById('tdots');
  const tPrev  = document.getElementById('tPrev');
  const tNext  = document.getElementById('tNext');

  if (ttrack) {
    const slides = ttrack.querySelectorAll('.tslide');
    let cur = 0, timer;

    slides.forEach((_, i) => {
      const d = document.createElement('div');
      d.className = 'tdot' + (i === 0 ? ' on' : '');
      d.addEventListener('click', () => go(i));
      tdots.appendChild(d);
    });

    function updateDots() {
      tdots.querySelectorAll('.tdot').forEach((d, i) => d.classList.toggle('on', i === cur));
    }

    function go(idx) {
      cur = (idx + slides.length) % slides.length;
      ttrack.style.transform = `translateX(-${cur * 100}%)`;
      updateDots();
      clearInterval(timer);
      timer = setInterval(() => go(cur + 1), 5500);
    }

    tPrev && tPrev.addEventListener('click', () => go(cur - 1));
    tNext && tNext.addEventListener('click', () => go(cur + 1));

    // Touch
    let tx = 0;
    ttrack.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
    ttrack.addEventListener('touchend', e => {
      const d = tx - e.changedTouches[0].screenX;
      if (Math.abs(d) > 44) go(cur + (d > 0 ? 1 : -1));
    }, { passive: true });

    timer = setInterval(() => go(cur + 1), 5500);
  }


  /* ─── GALLERY LIGHTBOX ────────────────────────────────── */
  document.querySelectorAll('.gitem').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src.replace(/w=\d+/, 'w=1400');

      const lb = document.createElement('div');
      lb.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(59,35,20,0.92);display:flex;align-items:center;justify-content:center;padding:20px;cursor:pointer;animation:fadeIn .3s ease';

      const img = document.createElement('img');
      img.src = src;
      img.style.cssText = 'max-width:90vw;max-height:90vh;object-fit:contain;width:auto;height:auto;border-radius:4px;box-shadow:0 24px 80px rgba(0,0,0,0.5)';

      const close = document.createElement('button');
      close.textContent = '✕';
      close.style.cssText = 'position:fixed;top:20px;right:24px;background:rgba(250,247,242,0.15);border:1px solid rgba(250,247,242,0.4);color:#faf7f2;font-size:16px;width:40px;height:40px;border-radius:50%;cursor:pointer;z-index:9001;backdrop-filter:blur(8px)';

      lb.append(img, close);
      document.body.append(lb);
      document.body.style.overflow = 'hidden';

      const destroy = () => { lb.remove(); document.body.style.overflow = ''; };
      lb.addEventListener('click', destroy);
      close.addEventListener('click', e => { e.stopPropagation(); destroy(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') destroy(); }, { once: true });
    });
  });


  /* ─── CONTACT FORM ────────────────────────────────────── */
  const form      = document.getElementById('contactForm');
  const formThanks= document.getElementById('formThanks');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const name  = form.querySelector('#cname');
      const email = form.querySelector('#cemail');
      let ok = true;

      [name, email].forEach(f => {
        if (!f.value.trim()) {
          f.style.borderColor = '#b56a5a';
          f.style.animation = 'shakeX .4s ease';
          setTimeout(() => { f.style.borderColor = ''; f.style.animation = ''; }, 900);
          ok = false;
        }
      });

      if (!ok) return;

      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        form.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
        btn.style.opacity = '';
        formThanks && formThanks.classList.add('show');
        setTimeout(() => formThanks && formThanks.classList.remove('show'), 5500);
      }, 1600);
    });
  }


  /* ─── SCROLL TO TOP ───────────────────────────────────── */
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    scrollTopBtn && scrollTopBtn.classList.toggle('show', window.scrollY > 380);
  }, { passive: true });

  scrollTopBtn && scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();
