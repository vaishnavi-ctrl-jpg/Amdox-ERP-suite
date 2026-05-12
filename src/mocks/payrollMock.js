// src/mocks/payrollMock.js
const generateId = () => Date.now().toString()

const db = []

module.exports = {
  create: async (data) => {
    const payroll = {
      _id: generateId(),
      status: "PROCESSED",
      ...data
    }
    db.push(payroll)
    return payroll
  },

  find: async () => db
}