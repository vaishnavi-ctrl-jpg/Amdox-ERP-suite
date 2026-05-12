// src/mocks/employeeMock.js
const generateId = () => Date.now().toString()

const db = []

module.exports = {
  create: async (data) => {
    const emp = { _id: generateId(), ...data, createdAt: new Date(), updatedAt: new Date() }
    db.push(emp)
    return emp
  },

  find: async (query = {}) => {
    return db.filter(e => !query.tenantId || e.tenantId === query.tenantId)
  },

  findById: async (id) => db.find(e => e._id === id)
}