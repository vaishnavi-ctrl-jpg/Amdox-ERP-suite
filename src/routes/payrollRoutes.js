const express = require('express')
const router = express.Router()

const { createPayroll, getPayroll } = require('../controllers/payrollController')

router.post('/', createPayroll)
router.get('/', getPayroll)

module.exports = router