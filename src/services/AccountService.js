const BaseService = require('./BaseService');
const { createAccount } = require('../factories/accountFactory');

class AccountService extends BaseService {
  constructor(accountRepository, userService) {
    super(accountRepository);
    this.userService = userService;
  }

  createAccount(payload) {
    const { userId, name, type, userName } = payload;
    if (!userId || !name || !type) {
      throw new Error('userId, name e type são obrigatórios');
    }

    this.userService.ensureUser(userId, userName || name);

    const accountEntity = createAccount({ userId, name, type });
    return this.repository.save(accountEntity);
  }

  getAccountsByUser(userId) {
    if (!userId) {
      throw new Error('userId é obrigatório');
    }

    return this.repository
      .findAll((account) => account.userId === userId)
      .map((account, index) => ({
        ...account,
        label: `${account.name} (${account.type})`,
        order: index + 1,
      }));
  }
}

module.exports = AccountService;


