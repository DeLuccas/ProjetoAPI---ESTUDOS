const express = require('express');

function reportRoutes(reportService) {
  const router = express.Router();

  router.get('/summary', (req, res) => {
    try {
      const { userId, month } = req.query;
      const summary = reportService.getMonthlySummary(userId, month);
      res.json({ data: summary });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  return router;
}

module.exports = reportRoutes;
