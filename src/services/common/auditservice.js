exports.log = async (action, data) => {
  console.log("AUDIT:", action, data);
};


const payrollEmitter = require('../../events/payrollemitter')                        //corrected

payrollEmitter.on('payrollProcessed', async (payroll) => {

  console.log("AUDIT:", payroll.employeeId)

  })