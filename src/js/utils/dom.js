(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.utils = app.utils || {};

  const ACTIVE_TAB_CLASSES = ['bg-umber', 'text-sand', 'border-sand'];
  const INACTIVE_TAB_CLASSES = ['bg-obsidian', 'text-stone', 'border-stone/40'];

  /**
   * Atualiza o estado visual ativo dentro de um grupo de abas.
   * @param {NodeListOf<Element>|Element[]} tabs
   * @param {Element} activeTab
   */
  app.utils.setActiveTab = function setActiveTab(tabs, activeTab) {
    tabs.forEach((tab) => {
      tab.classList.remove(...ACTIVE_TAB_CLASSES);
      tab.classList.add(...INACTIVE_TAB_CLASSES);
    });

    activeTab.classList.remove(...INACTIVE_TAB_CLASSES);
    activeTab.classList.add(...ACTIVE_TAB_CLASSES);
  };
})();
