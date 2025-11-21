const BaseService = require('./BaseService');
const { createCategory } = require('../factories/categoryFactory');

class CategoryService extends BaseService {
  constructor(categoryRepository) {
    super(categoryRepository);
  }

  ensureCategory({ userId, categoryId, categoryName, kind = 'expense' }) {
    if (categoryId) {
      const existing = this.repository.findById(categoryId);
      if (!existing) {
        throw new Error('Categoria informada não foi encontrada');
      }
      return existing;
    }

    if (!categoryName) {
      return null;
    }

    const categoryEntity = createCategory({ userId, name: categoryName, kind });
    return this.repository.save(categoryEntity);
  }
}

module.exports = CategoryService;


