// ===== ANIMATIONS.JS — GuidevTech =====
// Extra animation enhancements

// Smooth parallax on hero elements
(function initParallax() {
  const hero = document.querySelector('.hero-content');
  const visual = document.querySelector('.hero-visual');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      hero.style.transform = `translateY(${scrolled * 0.12}px)`;
      hero.style.opacity = 1 - (scrolled / window.innerHeight) * 1.2;
      if (visual) visual.style.transform = `translateY(${scrolled * 0.06}px)`;
    }
  });
})();

// Tilt effect on dashboard preview
(function initTilt() {
  const el = document.querySelector('.dashboard-preview');
  if (!el) return;

  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 6}deg) scale(1.02)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
})();

// Number ticker for stats
(function initNumberTicker() {
  const observer = new MutationObserver(() => {});

  // Stagger service cards on load
  const cards = document.querySelectorAll('.service-card');
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 60}ms`;
  });
})();

// Smooth horizontal scroll on mobile for services
(function initHorizontalScrollHint() {
  if (window.innerWidth > 768) return;
  const grid = document.querySelector('.services-grid');
  if (!grid) return;
  // Add subtle scroll hint via CSS overflow
  grid.style.overflowX = 'auto';
  grid.style.scrollSnapType = 'x mandatory';
  grid.style.webkitOverflowScrolling = 'touch';
  document.querySelectorAll('.service-card').forEach(card => {
    card.style.scrollSnapAlign = 'start';
    card.style.minWidth = '280px';
  });
})();
