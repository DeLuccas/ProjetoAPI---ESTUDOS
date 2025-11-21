const BaseService = require('./BaseService');

class UserService extends BaseService {
  constructor(userRepository) {
    super(userRepository);
  }

  ensureUser(userId, name = 'Usuário') {
    if (!userId) {
      throw new Error('userId é obrigatório');
    }

    const existing = this.repository.findById(userId);
    if (existing) {
      return existing;
    }

    const user = {
      id: userId,
      name,
      createdAt: new Date().toISOString(),
    };

    return this.repository.save(user);
  }
}

module.exports = UserService;


