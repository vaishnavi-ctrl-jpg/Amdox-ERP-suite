
//corrected

const useMock = true

const Payroll = useMock
  ? require('../mocks/payrollMock')
  : require('../models/Payroll')

const payrollEmitter = require('../events/payrollemitter')

// CREATE payroll
const createPayroll = async (req, res, next) => {

  try {

    const payroll = await Payroll.create(req.body)

    console.log("EVENT EMITTING")

    // EMIT EVENT AFTER PAYROLL EXISTS
    payrollEmitter.emit('payrollProcessed', payroll)

    res.status(201).json({
      success: true,
      data: payroll
    })

  } catch (err) {

    next(err)

  }

}

// GET payroll records
const getPayroll = async (req, res, next) => {

  try {

    const data = await Payroll.find()

    res.status(200).json({
      success: true,
      data
    })

  } catch (err) {

    next(err)

  }

}

module.exports = { createPayroll, getPayroll }