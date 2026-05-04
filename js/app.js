/* ═══════════════════════════════════════════
   App — Router & Main Controller
   ═══════════════════════════════════════════ */

const App = {
  currentRoute: null,

  init() {
    this.setupNavigation();
    this.setupMobileMenu();
    this.handleRoute();

    // Listen for hash changes
    window.addEventListener('hashchange', () => this.handleRoute());

    // Initialize animations
    Animations.init();

    // Smooth scroll for hash links on home page  
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#/"]');
      if (anchor) {
        e.preventDefault();
        const hash = anchor.getAttribute('href');
        window.location.hash = hash;
      }
    });
  },

  /* ─── Router ─── */
  navigate(path) {
    window.location.hash = path;
  },

  parseRoute() {
    const hash = window.location.hash.replace('#', '') || '/';
    const parts = hash.split('/').filter(Boolean);

    if (parts.length === 0) {
      return { type: 'home' };
    }
    if (parts[0] === 'category' && parts.length >= 2) {
      return { type: 'category', categoryId: parts[1] };
    }
    if (parts[0] === 'article' && parts.length >= 3) {
      return { type: 'article', categoryId: parts[1], articleId: parts[2] };
    }
    return { type: '404' };
  },

  handleRoute() {
    const route = this.parseRoute();
    const main = document.getElementById('main-content');

    // Clean up previous animations
    Animations.cleanup();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Render content
    let html = '';
    switch (route.type) {
      case 'home':
        html = Renderer.renderHome();
        break;
      case 'category':
        html = Renderer.renderCategory(route.categoryId);
        break;
      case 'article':
        html = Renderer.renderArticle(route.categoryId, route.articleId);
        break;
      default:
        html = Renderer.render404();
    }

    main.innerHTML = html;

    // Update active nav link
    this.updateActiveNav(route);

    // Post-render hooks (diagrams, animations, etc.)
    Renderer.afterRender(route);

    // Close mobile menu if open
    this.closeMobileMenu();

    this.currentRoute = route;
  },

  /* ─── Navigation ─── */
  setupNavigation() {
    const navLinks = document.querySelectorAll('.navbar__link[data-route]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        this.navigate(route);
      });
    });
  },

  updateActiveNav(route) {
    const navLinks = document.querySelectorAll('.navbar__link[data-route]');
    navLinks.forEach(link => {
      link.classList.remove('active');
      const linkRoute = link.getAttribute('data-route');

      if (route.type === 'home' && linkRoute === '/') {
        link.classList.add('active');
      } else if (route.type === 'category' && linkRoute === `/category/${route.categoryId}`) {
        link.classList.add('active');
      } else if (route.type === 'article' && linkRoute === `/category/${route.categoryId}`) {
        link.classList.add('active');
      }
    });
  },

  /* ─── Mobile Menu ─── */
  setupMobileMenu() {
    const toggle = document.querySelector('.navbar__toggle');
    const menu = document.querySelector('.navbar__menu');

    if (toggle) {
      toggle.addEventListener('click', () => {
        toggle.classList.toggle('open');
        menu.classList.toggle('open');
      });
    }
  },

  closeMobileMenu() {
    const toggle = document.querySelector('.navbar__toggle');
    const menu = document.querySelector('.navbar__menu');
    if (toggle) toggle.classList.remove('open');
    if (menu) menu.classList.remove('open');
  }
};

// ─── Boot ───
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
