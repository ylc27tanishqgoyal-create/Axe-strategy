// ======================================
// AXE STRATEGY — script.js
// Scroll animations + navbar shrink
// ======================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // --- Reveal on scroll ---
  const revealElements = () => {
    const selectors = [
      '.channel-card',
      '.pricing-card',
      '.stat-card',
      '.incentive-layer',
      '.rural-channel-card',
      '.rural-pricing-card',
      '.village-node',
      '.rural-incentive-card',
      '.compare-col',
      '.section-header',
      '.barber-quote',
      '.cluster-town',
      '.cluster-model',
      '.incentive-qcomm-note',
      '.comparison-conclusion',
    ];

    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.classList.add('reveal');
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // stagger siblings
          const parent = entry.target.parentElement;
          const siblings = [...parent.children].filter(c => c.classList.contains('reveal'));
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = `${idx * 80}ms`;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  };

  revealElements();

  // --- Active nav highlight on scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(l => l.classList.remove('section-active'));
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => sectionObserver.observe(s));

  // --- Subtle parallax on hero products ---
  const heroProducts = document.querySelectorAll('.product-img');
  if (heroProducts.length > 0) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      heroProducts.forEach((el, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        el.style.transform = `translateY(${dir * scroll * 0.04}px)`;
      });
    }, { passive: true });
  }

  // --- Cursor glow effect (desktop only) ---
  if (window.innerWidth > 900) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      background: radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%);
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
    `;

    // Adjust for rural page
    if (document.body.classList.contains('page-rural')) {
      glow.style.background = 'radial-gradient(circle, rgba(232,160,64,0.04) 0%, transparent 70%)';
    }

    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

});
