// src/mocks/inventoryMock.js

const generateId = () => Date.now().toString()   //corrected 

const db = []

module.exports = {
  create: async (data) => {
    const item = { _id: generateId(), ...data }
    db.push(item)
    return item
  },

  find: async () => db
}