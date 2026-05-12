const useMock = true

const Leave = useMock
  ? require('../mocks/leaveMock')
  : require('../models/Leave')

const createLeave = async (req, res, next) => {
  try {
    const leave = await Leave.create(req.body)
    res.status(201).json({ success: true, data: leave })
  } catch (err) {
    next(err)
  }
}

const getLeaves = async (req, res, next) => {
  try {
    const data = await Leave.find()
    res.status(200).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

module.exports = { createLeave, getLeaves }