const { randomUUID } = require('crypto');

function generateId(prefix = 'id') {
  return `${prefix}-${randomUUID()}`;
}

module.exports = { generateId };


