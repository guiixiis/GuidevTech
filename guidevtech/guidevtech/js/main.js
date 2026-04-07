// ===== MAIN.JS — GuidevTech =====

// --- LOADER ---
(function initLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  const text = document.getElementById('loaderText');
  const steps = ['Carregando recursos...', 'Conectando serviços...', 'Preparando interface...', 'Quase lá...', 'Pronto!'];
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress > 100) progress = 100;
    fill.style.width = progress + '%';
    const idx = Math.min(Math.floor(progress / 25), steps.length - 1);
    text.textContent = steps[idx];
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => loader.classList.add('hidden'), 400);
    }
  }, 120);
})();

// --- SCROLL PROGRESS BAR ---
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scrollProgress';
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(scrolled, 100) + '%';
  });
})();

// --- CURSOR ---
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let fx = 0, fy = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    cx = e.clientX; cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
  });

  function animFollower() {
    fx += (cx - fx) * 0.12;
    fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animFollower);
  }
  animFollower();

  document.querySelectorAll('a, button, .service-card, .pricing-card, .feature-item, .tc-dot, .quick-reply').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('active'); follower.classList.add('active'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); follower.classList.remove('active'); });
  });
})();

// --- NAVBAR ---
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));

  // Smooth close on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
})();

// --- THEME TOGGLE ---
(function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('.theme-icon');
  const saved = localStorage.getItem('gt-theme') || 'dark';
  if (saved === 'light') { document.documentElement.setAttribute('data-theme', 'light'); icon.textContent = '☾'; }

  toggle.addEventListener('click', () => {
    const isDark = !document.documentElement.hasAttribute('data-theme') || document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'light');
      icon.textContent = '☾';
      localStorage.setItem('gt-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      icon.textContent = '☀';
      localStorage.setItem('gt-theme', 'dark');
    }
  });
})();

// --- HERO CANVAS (particle network) ---
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [], W, H, animFrame;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 2 + 0.5;
      this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,229,200,${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,229,200,${0.06 * (1 - d / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animFrame = requestAnimationFrame(loop);
  }
  loop();
})();

// --- REVEAL ON SCROLL ---
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(el => observer.observe(el));
})();

// --- COUNT UP ANIMATION ---
(function initCountUp() {
  const nums = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-count'));
        let start = 0;
        const dur = 1800;
        const step = (timestamp) => {
          if (!entry.target._startTime) entry.target._startTime = timestamp;
          const progress = Math.min((timestamp - entry.target._startTime) / dur, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          entry.target.textContent = Math.floor(ease * target);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  nums.forEach(n => observer.observe(n));
})();

// --- PRICING TOGGLE ---
(function initPricing() {
  const toggle = document.getElementById('pricingToggle');
  if (!toggle) return;
  toggle.addEventListener('change', () => {
    document.querySelectorAll('.price-value.monthly').forEach(el => el.style.display = toggle.checked ? 'none' : '');
    document.querySelectorAll('.price-value.annual').forEach(el => el.style.display = toggle.checked ? '' : 'none');
  });
})();

// --- TESTIMONIALS SLIDER ---
(function initTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('tcDots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoInterval;
  const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

  // Create dots
  const maxPages = Math.ceil(total / perView);
  for (let i = 0; i < maxPages; i++) {
    const dot = document.createElement('div');
    dot.classList.add('tc-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function goTo(idx) {
    current = (idx + maxPages) % maxPages;
    const offset = -(current * (100 / perView) * perView);
    track.style.transform = `translateX(${offset}%)`;
    dotsContainer.querySelectorAll('.tc-dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('prevTestimonial').addEventListener('click', () => { clearInterval(autoInterval); goTo(current - 1); startAuto(); });
  document.getElementById('nextTestimonial').addEventListener('click', () => { clearInterval(autoInterval); goTo(current + 1); startAuto(); });

  function startAuto() { autoInterval = setInterval(() => goTo(current + 1), 4000); }
  startAuto();
})();

// --- CONTACT FORM ---
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function validate() {
    let valid = true;
    const name = document.getElementById('formName');
    const email = document.getElementById('formEmail');
    const msg = document.getElementById('formMessage');

    if (!name.value.trim() || name.value.trim().length < 2) {
      document.getElementById('nameError').textContent = 'Informe seu nome completo';
      name.classList.add('error'); valid = false;
    } else { document.getElementById('nameError').textContent = ''; name.classList.remove('error'); }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value)) {
      document.getElementById('emailError').textContent = 'E-mail inválido';
      email.classList.add('error'); valid = false;
    } else { document.getElementById('emailError').textContent = ''; email.classList.remove('error'); }

    if (!msg.value.trim() || msg.value.trim().length < 10) {
      document.getElementById('msgError').textContent = 'Mensagem muito curta (mín. 10 caracteres)';
      msg.classList.add('error'); valid = false;
    } else { document.getElementById('msgError').textContent = ''; msg.classList.remove('error'); }

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    const btn = document.getElementById('formSubmit');
    const label = document.getElementById('submitLabel');
    btn.disabled = true;
    label.textContent = 'Enviando...';

    setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
      btn.disabled = false;
      label.textContent = 'Enviar mensagem';
      const success = document.getElementById('formSuccess');
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1800);
  });
})();

// --- BACK TO TOP ---
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// --- SERVICE CARD MOUSE GLOW ---
(function initCardGlow() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
})();

console.log('%c GuidevTech ', 'background: #00e5c8; color: #000; font-weight: 900; font-size: 16px; padding: 8px 16px; border-radius: 6px;');
console.log('%c Assistência Online — v1.0.0', 'color: #00e5c8; font-size: 12px;');
