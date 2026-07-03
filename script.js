/* Mostafa Ahmed — portfolio v7 · polished · responsive */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    const spotlight = document.getElementById('hero-spotlight');
    if (spotlight) {
      spotlight.style.setProperty('--mx', e.clientX + 'px');
      spotlight.style.setProperty('--my', e.clientY + 'px');
    }
  }, { passive: true });

  function showAllContent() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .code-line, .reveal-on-scroll').forEach((el) => {
      el.classList.add('visible', 'in-view');
      el.style.opacity = '';
      el.style.transform = '';
    });
  }

  showAllContent();

  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  let loadDone = false;

  if (preloaderBar) preloaderBar.style.width = '0%';

  const loadInterval = prefersReducedMotion ? null : setInterval(() => {
    const w = parseFloat(preloaderBar?.style.width || '0') || 0;
    const next = Math.min(w + 10, 100);
    if (preloaderBar) preloaderBar.style.width = next + '%';
    if (next >= 100 && loadInterval) clearInterval(loadInterval);
  }, 55);

  function finishLoad() {
    if (loadDone) return;
    loadDone = true;
    if (loadInterval) clearInterval(loadInterval);
    if (preloaderBar) preloaderBar.style.width = '100%';
    preloader?.classList.add('hidden');
    document.body.classList.remove('scroll-locked', 'loading');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    showAllContent();
  }

  if (document.readyState === 'complete') {
    setTimeout(finishLoad, 200);
  } else {
    window.addEventListener('load', () => setTimeout(finishLoad, 350));
  }
  setTimeout(finishLoad, 1400);

  const canvas = document.getElementById('bg-canvas');
  if (canvas && !prefersReducedMotion && !isMobile) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.4 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.18;
        this.speedY = (Math.random() - 0.5) * 0.18;
        this.opacity = Math.random() * 0.3 + 0.05;
        this.color = ['#e8613a', '#c9a55c', '#1a535c'][Math.floor(Math.random() * 3)];
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (isFinePointer) {
          const dx = mouseX - this.x;
          const dy = mouseY - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            this.x -= dx * 0.0012;
            this.y -= dy * 0.0012;
          }
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(55, Math.floor((canvas.width * canvas.height) / 24000));
      for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => { p.update(); p.draw(); });
      requestAnimationFrame(loop);
    }

    resizeCanvas();
    initParticles();
    loop();
    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); }, { passive: true });
  } else if (canvas) {
    canvas.style.display = 'none';
  }

  const scrollProgress = document.getElementById('scroll-progress');
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  function closeMenu() {
    navToggle?.classList.remove('active');
    navLinks?.classList.remove('open');
    document.body.classList.remove('menu-open');
  }

  function onScroll() {
    const scrollY = window.scrollY;
    nav?.classList.toggle('scrolled', scrollY > 50);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = docHeight > 0 ? (scrollY / docHeight) * 100 + '%' : '0%';
    }
    updateActiveNav();
    if (!prefersReducedMotion) {
      document.querySelectorAll('.floating-orb').forEach((orb, i) => {
        orb.style.transform = `translateY(${-scrollY * (i + 1) * 0.005}px)`;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  navToggle?.addEventListener('click', () => {
    const opening = !navLinks?.classList.contains('open');
    navToggle.classList.toggle('active', opening);
    navLinks?.classList.toggle('open', opening);
    document.body.classList.toggle('menu-open', opening);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  if (!prefersReducedMotion) {
    const scrollRevealObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          scrollRevealObs.unobserve(e.target);
        }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => scrollRevealObs.observe(el));
  } else {
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('in-view'));
  }

  if (isFinePointer && !isMobile) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const inner = card.querySelector('.project-card-inner');
        if (inner) {
          inner.style.transform = `rotateX(${((y - r.height / 2) / (r.height / 2)) * -2.5}deg) rotateY(${((x - r.width / 2) / (r.width / 2)) * 2.5}deg)`;
        }
      });
      card.addEventListener('mouseleave', () => {
        card.querySelector('.project-card-inner')?.style.setProperty('transform', '');
      });
    });
  }

  const track = document.getElementById('projects-track');
  if (track && isFinePointer && window.innerWidth > 768) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    track.addEventListener('mouseup', () => { isDown = false; track.classList.remove('is-dragging'); });
    track.addEventListener('mouseleave', () => { isDown = false; track.classList.remove('is-dragging'); });
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.4;
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a[data-nav]');
  const sideItems = document.querySelectorAll('.side-nav a[data-side]');

  function updateActiveNav() {
    let current = 'hero';
    const offset = window.innerWidth <= 768 ? 100 : 150;
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - offset) current = s.id;
    });
    navItems.forEach((item) => item.classList.toggle('active', item.dataset.nav === current));
    sideItems.forEach((item) => item.classList.toggle('active', item.dataset.side === current));
  }

  onScroll();
})();
