const BaseRepository = require('./BaseRepository');

class TransactionsRepositroy extends BaseRepository{
    constructor(store){
        super(store);
    }
}

module.exports = TransactionsRepositroy;