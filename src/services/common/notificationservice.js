
//corrected
const emailQueue = require("../../jobs/emailJob");

const payrollEmitter = require('../../events/payrollemitter')

const { generatePayslip } = require('../../utils/pdfgeneration')

console.log("Notification listener loaded")

// SEND NOTIFICATION
exports.sendPaymentNotification = async (payment) => {

  await emailQueue.add("paymentSuccess", {
    amount: payment.amount,
  });

};

// EVENT LISTENER
payrollEmitter.on('payrollProcessed', async (payroll) => {

  console.log("📩 Payroll event received")

  const pdf = await generatePayslip(payroll)

  console.log("📄 PDF GENERATED:", pdf)

  await exports.sendPaymentNotification({
    amount: payroll.netSalary
  })

})