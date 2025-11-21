const express = require('express');

function transactionRoutes(transactionService) {
  const router = express.Router();

  router.get('/', (req, res) => {
    try {
      const { userId, type, accountId } = req.query;
      const transactions = transactionService.getTransactionsByUser(userId, {
        type,
        accountId,
      });
      res.json({ data: transactions });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  router.post('/', (req, res) => {
    try {
      const transaction = transactionService.createTransaction(req.body);
      res.status(201).json({ data: transaction });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  
  return router;
}

module.exports = transactionRoutes;


