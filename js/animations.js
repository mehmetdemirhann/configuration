/* ═══════════════════════════════════════════
   Animations — GSAP & ScrollTrigger Setup
   ═══════════════════════════════════════════ */
console.log('Animations script loaded');

window.Animations = {

  init() {
    console.log('Animations.init() called');
    if (typeof gsap === 'undefined') {
      console.warn('GSAP not loaded, animations disabled.');
      // Fallback: just show everything
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    this.initReveals();
    this.initCardMouseFollow();
    this.initNavbarScroll();
  },

  /* ─── Reveal on Scroll ─── */
  initReveals() {
    console.log('Animations.initReveals() called');
    // Kill existing ScrollTriggers to avoid duplicates
    ScrollTrigger.getAll().forEach(st => {
      if (st.vars && st.vars._isReveal) st.kill();
    });

    // Standard reveals
    gsap.utils.toArray('.reveal').forEach(el => {
      if (el.dataset.revealed) return;
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true,
            _isReveal: true
          },
          onComplete: () => { el.dataset.revealed = 'true'; }
        }
      );
    });

    // Stagger children
    gsap.utils.toArray('.stagger-children').forEach(parent => {
      if (parent.dataset.revealed) return;
      const children = parent.children;
      gsap.fromTo(children,
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: parent,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true,
            _isReveal: true
          },
          onComplete: () => { parent.dataset.revealed = 'true'; }
        }
      );
    });
  },

  /* ─── Card Mouse Follow Effect ─── */
  initCardMouseFollow() {
    document.addEventListener('mousemove', (e) => {
      const cards = document.querySelectorAll('.card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
      });
    });
  },

  /* ─── Navbar scroll effect ─── */
  initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  },

  /* ─── Clean up for page transitions ─── */
  cleanup() {
    ScrollTrigger.getAll().forEach(st => st.kill());
  }
};
