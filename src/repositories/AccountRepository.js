const BaseRepository = require('./BaseRepository');

class AccountRepository extends BaseRepository {
  constructor(store) {
    super(store);
  }
}

module.exports = AccountRepository;


