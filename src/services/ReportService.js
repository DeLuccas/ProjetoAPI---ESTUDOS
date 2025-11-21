class ReportService {
  constructor(transactionService, categoryRepository) {
    this.transactionService = transactionService;
    this.categoryRepository = categoryRepository;
  }

  getMonthlySummary(userId, month) {
    if (!userId || !month) {
      throw new Error('userId e month são obrigatórios');
    }

    const baseTransactions = this.transactionService.getTransactionsByUser(userId);
    const targetTransactions = baseTransactions.filter((transaction) =>
      transaction.date.startsWith(month),
    );

    const totals = targetTransactions.reduce(
      (acc, transaction) => {
        if (transaction.type === 'income') {
          acc.income += transaction.amount;
        } else {
          acc.expense += transaction.amount;
        }
        return acc;
      },
      { income: 0, expense: 0 },
    );

    const balance = totals.income - totals.expense;

    const categoryTotalsMap = targetTransactions.reduce((acc, transaction) => {
      const category = this.categoryRepository.findById(transaction.categoryId);
      const key = category ? category.name : 'Sem categoria';
      const current = acc.get(key) || 0;
      acc.set(key, current + transaction.amount);
      return acc;
    }, new Map());

    const categoryTotals = Array.from(categoryTotalsMap.entries()).map(
      ([name, total]) => ({ name, total }),
    );

    return {
      month,
      totalTransactions: targetTransactions.length,
      totals,
      balance,
      categoryTotals,
    };
  }
}

module.exports = ReportService;


