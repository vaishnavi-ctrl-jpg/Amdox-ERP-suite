// src/mocks/leaveMock.js
const generateId = () => Date.now().toString()

const db = []

module.exports = {
  create: async (data) => {
    const leave = { _id: generateId(), status: "PENDING", ...data }
    db.push(leave)
    return leave
  },

  find: async () => db
}