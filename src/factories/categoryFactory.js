const { generateId } = require('../utils/idGenerator');

function createCategory({ userId, name, kind }) {
  if (!userId || !name || !kind) {
    throw new Error('userId, name e kind são obrigatórios para criar uma categoria');
  }

  return {
    id: generateId('cat'),
    userId,
    name,
    kind,
    createdAt: new Date().toISOString(),
  };
}

module.exports = { createCategory };


