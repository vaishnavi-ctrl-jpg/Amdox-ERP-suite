const useMock = true

const Employee = useMock
  ? require('../mocks/employeeMock')
  : require('../models/Employee')

// CREATE
const createEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.create(req.body)
    res.status(201).json({ success: true, data: emp })
  } catch (err) {
    next(err)
  }
}

// GET ALL
const getEmployees = async (req, res, next) => {
  try {
    const data = await Employee.find()
    res.status(200).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

module.exports = { createEmployee, getEmployees }