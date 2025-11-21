const { generateId } = require('../utils/idGenerator');

function createAccount({ userId, name, type }) {
  if (!userId || !name || !type) {
    throw new Error('userId, name e type são obrigatórios para criar uma conta');
  }

  return {
    id: generateId('acc'),
    userId,
    name,
    type,
    createdAt: new Date().toISOString(),
  };
}

module.exports = { createAccount };


