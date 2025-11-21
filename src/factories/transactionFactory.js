const { generateId } = require('../utils/idGenerator');

function createTransaction({
  userId,
  accountId,
  categoryId,
  type,
  amount,
  date,
  notes,
}) {
  if (!userId || !accountId || !type || !amount || !date) {
    throw new Error('userId, accountId, type, amount e date são obrigatórios');
  }

  return {
    id: generateId('tx'),
    userId,
    accountId,
    categoryId: categoryId || null,
    type,
    amount: Number(amount),
    date,
    notes: notes || null,
    createdAt: new Date().toISOString(),
  };
}

module.exports = { createTransaction };


