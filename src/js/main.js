(() => {
  /**
   * Ponto de entrada da aplicação.
   * Inicializa navegação, simulador de fluxos e diagramas de sequência.
   */
  function bootstrap() {
    const app = window.SystemDesign || {};
    const data = app.data || {};
    const modules = app.modules || {};

    modules.initNavigation?.();
    modules.initFlowSimulator?.(data.flows || {}, 'income');
    modules.initSequenceDiagram?.(data.sequences || {}, 'create-tx');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
