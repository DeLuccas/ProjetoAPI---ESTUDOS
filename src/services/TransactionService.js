const BaseService = require('./BaseService');
const { createTransaction } = require('../factories/transactionFactory');

class TransactionService extends BaseService {
  constructor(transactionRepository, accountRepository, categoryService) {
    super(transactionRepository);
    this.accountRepository = accountRepository;
    this.categoryService = categoryService;
  }

  createTransaction(payload) {
    const { userId, accountId, type, amount, date } = payload;
    if (!userId || !accountId || !type || !amount || !date) {
      throw new Error('userId, accountId, type, amount e date são obrigatórios');
    }

    const account = this.accountRepository.findById(accountId);
    if (!account || account.userId !== userId) {
      throw new Error('Conta inválida para o usuário informado');
    }

    const category = this.categoryService.ensureCategory({
      userId,
      categoryId: payload.categoryId,
      categoryName: payload.categoryName,
      kind: payload.kind || type,
    });

    const transactionEntity = createTransaction({
      ...payload,
      categoryId: category ? category.id : payload.categoryId || null,
    });

    return this.repository.save(transactionEntity);
  }

  getTransactionsByUser(userId, filters = {}) {
    if (!userId) {
      throw new Error('userId obrigatório');
    }

    return this.repository
      .findAll((transaction) => transaction.userId === userId)
      .filter((transaction) =>
        filters.type ? transaction.type === filters.type : true,
      )
      .filter((transaction) =>
        filters.accountId ? transaction.accountId === filters.accountId : true,
    );
  }
}

module.exports = TransactionService;











