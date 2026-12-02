(() => {
  const app = (window.SystemDesign = window.SystemDesign || {});
  app.data = app.data || {};

  /**
   * Interações internas do backend por endpoint para o diagrama de sequência.
   */
  app.data.sequences = {
    'create-tx': [
      { from: 0, to: 1, label: '1. POST /api/v1/transactions (JSON + Cookie)', type: 'req' },
      { from: 1, to: 2, label: '2. Valida JWT & Injeta UserPrincipal', type: 'internal' },
      { from: 2, to: 3, label: '3. @Valid RequestDTO -> create(dto, userId)', type: 'req' },
      { from: 3, to: 4, label: '4. findCategoryByIdAndUserId(catId, userId)', type: 'req' },
      { from: 4, to: 5, label: '5. SELECT * FROM categories WHERE id=? AND user_id=?', type: 'db' },
      { from: 5, to: 4, label: '6. Retorna Category (Ownership confirmado)', type: 'res' },
      { from: 3, to: 3, label: '7. Converte BigDecimal, define status & regra OVERDUE', type: 'self' },
      { from: 3, to: 4, label: '8. save(transactionEntity)', type: 'req' },
      { from: 4, to: 5, label: '9. INSERT INTO transactions (...) VALUES (...)', type: 'db' },
      { from: 5, to: 4, label: '10. Registro persistido (UUID gerado)', type: 'res' },
      { from: 3, to: 2, label: '11. Mapeia para TransactionResponseDTO', type: 'res' },
      { from: 2, to: 0, label: '12. HTTP 201 Created (JSON)', type: 'res' },
    ],
    'pay-tx': [
      { from: 0, to: 1, label: '1. PATCH /api/v1/transactions/{id}/pay', type: 'req' },
      { from: 1, to: 2, label: '2. Autentica Sessão & Extrai userId', type: 'internal' },
      { from: 2, to: 3, label: '3. markAsPaid(txId, userId)', type: 'req' },
      { from: 3, to: 4, label: '4. findByIdAndUserId(txId, userId)', type: 'req' },
      { from: 4, to: 5, label: '5. SELECT * FROM transactions WHERE id=? AND user_id=?', type: 'db' },
      { from: 5, to: 4, label: '6. Retorna Transaction (ou lança 404/403)', type: 'res' },
      { from: 3, to: 3, label: '7. Valida type=EXPENSE, status=PAID, paidAt=now()', type: 'self' },
      { from: 3, to: 4, label: '8. Commit @Transactional (Dirty Checking)', type: 'req' },
      { from: 4, to: 5, label: "9. UPDATE transactions SET status='PAID', paid_at=?", type: 'db' },
      { from: 5, to: 2, label: '10. Retorna TransactionResponseDTO atualizado', type: 'res' },
      { from: 2, to: 0, label: '11. HTTP 200 OK (Data efetiva registrada)', type: 'res' },
    ],
    'dash-sum': [
      { from: 0, to: 1, label: '1. GET /api/v1/dashboard/summary?start=...&end=...', type: 'req' },
      { from: 1, to: 2, label: '2. Valida JWT & UserPrincipal', type: 'internal' },
      { from: 2, to: 3, label: '3. getSummary(userId, startDate, endDate)', type: 'req' },
      { from: 3, to: 4, label: '4. sumByTypeAndStatus(userId, period)', type: 'req' },
      { from: 4, to: 5, label: "5. SELECT type, status, SUM(amount) ... WHERE status != 'CANCELED'", type: 'db' },
      { from: 5, to: 4, label: '6. Retorna agregações em NUMERIC(15,2)', type: 'res' },
      { from: 3, to: 3, label: '7. Calcula Saldo Realizado (RECEIVED - PAID) e Vencidas', type: 'self' },
      { from: 3, to: 2, label: '8. Retorna DashboardSummaryDTO', type: 'res' },
      { from: 2, to: 0, label: '9. HTTP 200 OK (Indicadores consolidados)', type: 'res' },
    ],
  };
})();
