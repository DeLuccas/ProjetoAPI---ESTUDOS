const express = require('express');

const accountRoutes = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const reportRoutes = require('./routes/reportRoutes');

const {
  usersStore,
  accountsStore,
  categoriesStore,
  transactionsStore,
} = require('./models/dataStore');

const UserRepository = require('./repositories/UserRepository');
const AccountRepository = require('./repositories/AccountRepository');
const CategoryRepository = require('./repositories/CategoryRepository');
const TransactionRepository = require('./repositories/TransactionRepository');

const UserService = require('./services/UserService');
const AccountService = require('./services/AccountService');
const CategoryService = require('./services/CategoryService');
const TransactionService = require('./services/TransactionService');
const ReportService = require('./services/ReportService');

const app = express();
app.use(express.json());

const userRepository = new UserRepository(usersStore);
const accountRepository = new AccountRepository(accountsStore);
const categoryRepository = new CategoryRepository(categoriesStore);
const transactionRepository = new TransactionRepository(transactionsStore);

const userService = new UserService(userRepository);
const categoryService = new CategoryService(categoryRepository);
const accountService = new AccountService(accountRepository, userService);
const transactionService = new TransactionService(
  transactionRepository,
  accountRepository,
  categoryService,
);
const reportService = new ReportService(transactionService, categoryRepository);

app.use('/accounts', accountRoutes(accountService));
app.use('/transactions', transactionRoutes(transactionService));
app.use('/reports', reportRoutes(reportService));

app.get('/', (req, res) => {
  res.json({ message: 'API de Finanças Pessoais ativa' });
});

module.exports = app;


