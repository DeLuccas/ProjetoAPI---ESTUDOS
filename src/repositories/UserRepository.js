const BaseRepository = require('./BaseRepository');

class UserRepository extends BaseRepository {
  constructor(store) {
    super(store);
  }
}

module.exports = UserRepository;


