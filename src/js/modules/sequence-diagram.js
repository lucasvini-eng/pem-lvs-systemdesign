(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.modules = app.modules || {};

  const TOTAL_COLUMNS = 6;
  const ACTORS = [
    'Angular Client',
    'Security Filter',
    'TxController',
    'TxService',
    'TxRepository',
    'PostgreSQL',
  ];

  const TYPE_BADGE_MAP = {
    req: { label: 'REQ', classes: 'bg-umber text-sand border-sand/50' },
    internal: { label: 'AUTH', classes: 'bg-umber/70 text-sand border-sand/40' },
    self: { label: 'REGRA', classes: 'bg-umber text-sand border-sand' },
    db: { label: 'SQL', classes: 'bg-obsidian text-stone border-stone/60' },
    res: { label: 'RESP', classes: 'bg-obsidian text-sand border-sand/50' },
  };

  /**
   * Gera o markup de uma linha do diagrama de sequência (Desktop).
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
   * Gera o card vertical legível para telas pequenas (Mobile).
   * @param {{ from: number, to: number, label: string, type: string }} row
   * @returns {string}
   */
  function buildMobileSequenceCard(row) {
    const fromActor = ACTORS[row.from] || `Camada ${row.from}`;
    const toActor = ACTORS[row.to] || `Camada ${row.to}`;
    const isSelf = row.from === row.to;
    const badge = TYPE_BADGE_MAP[row.type] || TYPE_BADGE_MAP.req;
    const cardBorder =
      row.type === 'db'
        ? 'border-stone/60 bg-obsidian'
        : row.type === 'res'
          ? 'border-sand/40 border-dashed bg-umber/20'
          : 'border-sand/50 bg-umber/35';

    const routeText = isSelf
      ? `↻ ${fromActor}`
      : `${fromActor} → ${toActor}`;

    return `
      <div class="p-3 rounded-lg border ${cardBorder} space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold text-sand break-words">${routeText}</span>
          <span class="font-mono text-[10px] px-1.5 py-0.5 rounded border shrink-0 ${badge.classes}">${badge.label}</span>
        </div>
        <div class="font-mono text-xs ${row.type === 'db' ? 'text-stone' : 'text-sand/90'} break-words leading-relaxed">
          ${row.label}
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
    const seqMobileContainer = document.getElementById('sequence-diagram-mobile');
    const seqTabs = document.querySelectorAll('.seq-tab');

    if (!seqContainer && !seqMobileContainer) return;

    function renderSequence(seqKey) {
      const rows = sequenceData[seqKey];
      if (!rows) return;

      if (seqContainer) {
        seqContainer.innerHTML = rows.map(buildSequenceRow).join('');
      }
      if (seqMobileContainer) {
        seqMobileContainer.innerHTML = rows.map(buildMobileSequenceCard).join('');
      }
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
