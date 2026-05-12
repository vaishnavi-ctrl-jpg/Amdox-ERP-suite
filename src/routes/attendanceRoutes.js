const express = require('express')
const router = express.Router()

const { createAttendance, getAttendance } = require('../controllers/attendanceController')

// POST attendance
router.post('/', createAttendance)

// GET attendance
router.get('/', getAttendance)

module.exports = router