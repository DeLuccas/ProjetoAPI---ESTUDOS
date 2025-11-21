const express = require('express');

function accountRoutes(accountService) {
  const router = express.Router();

  router.get('/', (req, res) => {
    try {
      const { userId } = req.query;
      const accounts = accountService.getAccountsByUser(userId);
      res.json({ data: accounts });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  router.post('/', (req, res) => {
    try {
      const account = accountService.createAccount(req.body);
      res.status(201).json({ data: account });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });
  return router;
}

module.exports = accountRoutes;


