class BaseRepository {
  constructor(store) {
    if (!(store instanceof Map)) {
    }
    this.store = store;
  }

  findAll(filterFn = () => true) {
    return Array.from(this.store.values()).filter(filterFn);
  }

  findById(id) {
    return this.store.get(id) || null;
  }

  save(entity) {
    if (!entity || !entity.id) {
      throw new Error('A entidade precisa ter um id');
    }
    this.store.set(entity.id, entity);
    return entity;
  }
}

module.exports = BaseRepository;


