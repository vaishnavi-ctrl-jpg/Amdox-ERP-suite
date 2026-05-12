const express = require('express')
const router = express.Router()

const { createLeave, getLeaves } = require('../controllers/leaveController')

router.post('/', createLeave)
router.get('/', getLeaves)

module.exports = router