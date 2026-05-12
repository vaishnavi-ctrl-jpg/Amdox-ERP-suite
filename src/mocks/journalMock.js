// src/mocks/journalMock.js
const generateId = () => Date.now().toString()


const db = []

module.exports = {
  create: async (data) => {
    const entry = { _id: generateId(), ...data }
    db.push(entry)
    return entry
  },

  find: async () => db
}