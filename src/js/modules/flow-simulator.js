(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.modules = app.modules || {};

  const BACKEND_LAYERS = new Set(['BACKEND', 'CONTROLLER', 'SERVICE', 'REPOSITORY']);
  const SIMULATION_STEP_MS = 650;
  const MOBILE_SCROLL_BREAKPOINT_PX = 640;

  /**
   * Retorna as classes de borda/fundo conforme a camada da etapa.
   * @param {string} layer
   * @returns {string}
   */
  function getCardStyle(layer) {
    if (BACKEND_LAYERS.has(layer)) {
      return 'bg-umber/35 border-sand/50';
    }
    if (layer === 'DATABASE') {
      return 'bg-obsidian border-stone';
    }
    return 'bg-obsidian border-stone/50';
  }

  /**
   * Destaca uma etapa e, em telas pequenas, garante visibilidade durante a simulação.
   * @param {NodeListOf<Element>} cards
   * @param {number} index
   */
  function highlightStep(cards, index) {
    cards.forEach((card) => card.classList.remove('step-active'));
    const activeCard = cards[index];
    if (!activeCard) return;

    activeCard.classList.add('step-active');
    if (window.innerWidth < MOBILE_SCROLL_BREAKPOINT_PX) {
      activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /**
   * Inicializa abas de fluxos de usuário e simulação passo a passo.
   * @param {Record<string, object>} flowData
   * @param {string} defaultFlowKey
   */
  app.modules.initFlowSimulator = function initFlowSimulator(flowData, defaultFlowKey = 'income') {
    const stepsContainer = document.getElementById('flow-steps-container');
    const flowTitle = document.getElementById('flow-title');
    const flowSubtitle = document.getElementById('flow-subtitle');
    const flowEndpoint = document.getElementById('flow-endpoint');
    const flowTabs = document.querySelectorAll('.flow-tab');
    const simulateBtn = document.getElementById('btn-simulate-flow');

    if (!stepsContainer || !flowTitle || !flowSubtitle || !flowEndpoint) return;

    let simulationInterval = null;

    function stopSimulation() {
      if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
      }
    }

    function renderFlow(flowKey) {
      stopSimulation();
      const data = flowData[flowKey];
      if (!data) return;

      flowTitle.textContent = data.title;
      flowSubtitle.textContent = data.subtitle;
      flowEndpoint.textContent = data.endpoint;

      stepsContainer.innerHTML = data.steps
        .map(
          (step, idx) => `
          <div id="flow-step-${idx}" class="flow-step-card p-3.5 rounded-lg border ${getCardStyle(step.layer)} transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-1.5">
                <span class="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-obsidian text-sand border border-stone/30">${step.n}</span>
                <span class="font-mono text-[10px] tracking-wider text-stone">${step.layer}</span>
              </div>
              <div class="text-xs font-bold text-sand">${step.title}</div>
              <p class="text-[11px] text-stone mt-1 leading-relaxed break-words">${step.desc}</p>
            </div>
          </div>
        `
        )
        .join('');
    }

    flowTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        app.utils.setActiveTab(flowTabs, btn);
        renderFlow(btn.dataset.flow);
      });
    });

    if (simulateBtn) {
      simulateBtn.addEventListener('click', () => {
        stopSimulation();
        const cards = document.querySelectorAll('.flow-step-card');
        if (!cards.length) return;

        let current = 0;
        highlightStep(cards, current);

        simulationInterval = setInterval(() => {
          current += 1;
          if (current < cards.length) {
            highlightStep(cards, current);
          } else {
            cards.forEach((card) => card.classList.remove('step-active'));
            stopSimulation();
          }
        }, SIMULATION_STEP_MS);
      });
    }

    renderFlow(defaultFlowKey);
  };
})();
