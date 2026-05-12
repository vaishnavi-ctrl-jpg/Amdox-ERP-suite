const useMock = true

const Attendance = useMock
  ? require('../mocks/attendanceMock')
  : require('../models/Attendance')

// CREATE
const createAttendance = async (req, res, next) => {
  try {
    const data = await Attendance.create(req.body)
    res.status(201).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

// GET ALL
const getAttendance = async (req, res, next) => {
  try {
    const data = await Attendance.find()
    res.status(200).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

module.exports = { createAttendance, getAttendance }