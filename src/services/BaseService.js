class BaseService {
  constructor(repository) {
    if (!repository) {
      throw new Error('Um repositório precisa estar no serviço');
    }
    this.repository = repository;
  }

  list(filterFn) {
    return this.repository.findAll(filterFn);
  }

  getById(id) {
    return this.repository.findById(id);
  }
}

module.exports = BaseService;


