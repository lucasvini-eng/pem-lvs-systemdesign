(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.modules = app.modules || {};

  const TOTAL_COLUMNS = 6;

  /**
   * Gera o markup de uma linha do diagrama de sequência.
   * @param {{ from: number, to: number, label: string, type: string }} row
   * @returns {string}
   */
  function buildSequenceRow(row) {
    if (row.from === row.to) {
      const leftPercent = row.from * (100 / TOTAL_COLUMNS) + 4;
      return `
        <div class="relative h-10 flex items-center">
          <div style="margin-left: ${leftPercent}%;" class="px-3 py-1 rounded bg-umber border border-sand text-[11px] font-mono text-sand shadow-sm">
            ↻ ${row.label}
          </div>
        </div>
      `;
    }

    const startCol = Math.min(row.from, row.to);
    const endCol = Math.max(row.from, row.to);
    const span = endCol - startCol;
    const isReverse = row.from > row.to;

    const leftPercent = startCol * (100 / TOTAL_COLUMNS) + 100 / (TOTAL_COLUMNS * 2);
    const widthPercent = span * (100 / TOTAL_COLUMNS);
    const arrowColor =
      row.type === 'db'
        ? 'border-stone text-stone'
        : row.type === 'res'
          ? 'border-sand/70 text-sand/90 border-dashed'
          : 'border-sand text-sand';

    return `
      <div class="relative h-10 flex items-center">
        <div style="margin-left: ${leftPercent}%; width: ${widthPercent}%;" class="flex flex-col justify-center">
          <div class="text-[11px] font-mono ${row.type === 'db' ? 'text-stone' : 'text-sand'} truncate px-2 mb-0.5 text-center">
            ${isReverse ? '◀── ' : ''}${row.label}${!isReverse ? ' ──▶' : ''}
          </div>
          <div class="w-full border-b-2 ${arrowColor}"></div>
        </div>
      </div>
    `;
  }

  /**
   * Inicializa as abas e renderização dos diagramas de sequência do backend.
   * @param {Record<string, Array>} sequenceData
   * @param {string} defaultSeqKey
   */
  app.modules.initSequenceDiagram = function initSequenceDiagram(sequenceData, defaultSeqKey = 'create-tx') {
    const seqContainer = document.getElementById('sequence-diagram-body');
    const seqTabs = document.querySelectorAll('.seq-tab');

    if (!seqContainer) return;

    function renderSequence(seqKey) {
      const rows = sequenceData[seqKey];
      if (!rows) return;
      seqContainer.innerHTML = rows.map(buildSequenceRow).join('');
    }

    seqTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        app.utils.setActiveTab(seqTabs, btn);
        renderSequence(btn.dataset.seq);
      });
    });

    renderSequence(defaultSeqKey);
  };
})();
