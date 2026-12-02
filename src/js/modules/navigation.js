(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.modules = app.modules || {};

  const MOBILE_BREAKPOINT_PX = 1024;
  const SCROLL_SPY_OFFSET_PX = 140;
  const ACTIVE_NAV_CLASSES = ['bg-umber', 'text-sand', 'border-sand/40'];
  const INACTIVE_NAV_CLASSES = ['text-stone', 'border-transparent'];

  /**
   * Inicializa navegação lateral, menu mobile e scroll spy das seções.
   */
  app.modules.initNavigation = function initNavigation() {
    const sidebar = document.getElementById('sidebar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.doc-section');

    if (mobileBtn && sidebar) {
      mobileBtn.addEventListener('click', () => {
        sidebar.classList.toggle('-translate-x-full');
      });
    }

    navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (sidebar && window.innerWidth < MOBILE_BREAKPOINT_PX) {
          sidebar.classList.add('-translate-x-full');
        }
      });
    });

    window.addEventListener('scroll', () => {
      let currentId = '';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - SCROLL_SPY_OFFSET_PX) {
          currentId = sec.getAttribute('id') || '';
        }
      });

      if (!currentId) return;

      navButtons.forEach((btn) => {
        const isActive = btn.dataset.target === currentId;
        btn.classList.toggle(ACTIVE_NAV_CLASSES[0], isActive);
        btn.classList.toggle(ACTIVE_NAV_CLASSES[1], isActive);
        btn.classList.toggle(ACTIVE_NAV_CLASSES[2], isActive);
        btn.classList.toggle(INACTIVE_NAV_CLASSES[0], !isActive);
        btn.classList.toggle(INACTIVE_NAV_CLASSES[1], !isActive);
      });
    });
  };
})();
