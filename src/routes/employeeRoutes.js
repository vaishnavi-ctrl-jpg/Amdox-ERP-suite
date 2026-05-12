const express = require('express')
const router = express.Router()

const { createEmployee, getEmployees } = require('../controllers/employeeController')

// create employee
router.post('/', createEmployee)

// get all employees
router.get('/', getEmployees)

module.exports = router