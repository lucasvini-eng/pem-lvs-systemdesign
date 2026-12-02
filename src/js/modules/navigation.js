(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.modules = app.modules || {};

  const MOBILE_BREAKPOINT_PX = 1024;
  const SCROLL_SPY_OFFSET_PX = 140;
  const ACTIVE_NAV_CLASSES = ['bg-umber', 'text-sand', 'border-sand/40'];
  const INACTIVE_NAV_CLASSES = ['text-stone', 'border-transparent'];

  /**
   * Inicializa navegação lateral, drawer mobile com backdrop e scroll spy das seções.
   */
  app.modules.initNavigation = function initNavigation() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-menu-close-btn');
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.doc-section');

    function setDrawerOpen(isOpen) {
      if (!sidebar) return;

      const shouldOpen = isOpen && window.innerWidth < MOBILE_BREAKPOINT_PX;
      sidebar.classList.toggle('-translate-x-full', !shouldOpen);
      document.body.classList.toggle('overflow-hidden', shouldOpen);

      if (backdrop) {
        backdrop.classList.toggle('hidden', !shouldOpen);
      }
      if (mobileBtn) {
        mobileBtn.setAttribute('aria-expanded', String(shouldOpen));
      }
    }

    if (mobileBtn && sidebar) {
      mobileBtn.addEventListener('click', () => {
        const isClosed = sidebar.classList.contains('-translate-x-full');
        setDrawerOpen(isClosed);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => setDrawerOpen(false));
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => setDrawerOpen(false));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= MOBILE_BREAKPOINT_PX) {
        document.body.classList.remove('overflow-hidden');
        backdrop?.classList.add('hidden');
        mobileBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (window.innerWidth < MOBILE_BREAKPOINT_PX) {
          setDrawerOpen(false);
        }
      });
    });

    window.addEventListener(
      'scroll',
      () => {
        let currentId = '';
        sections.forEach((sec) => {
          if (window.scrollY >= sec.offsetTop - SCROLL_SPY_OFFSET_PX) {
            currentId = sec.getAttribute('id') || '';
          }
        });

        if (!currentId) return;

        navButtons.forEach((btn) => {
          const isActive = btn.dataset.target === currentId;
          ACTIVE_NAV_CLASSES.forEach((cls) => btn.classList.toggle(cls, isActive));
          INACTIVE_NAV_CLASSES.forEach((cls) => btn.classList.toggle(cls, !isActive));
        });
      },
      { passive: true }
    );
  };
})();
