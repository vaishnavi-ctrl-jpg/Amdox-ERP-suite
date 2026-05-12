// src/mocks/attendanceMock.js
const generateId = () => Date.now().toString()

const db = []

module.exports = {
  create: async (data) => {
    const record = { _id: generateId(), ...data }
    db.push(record)
    return record
  },

  find: async () => db
}