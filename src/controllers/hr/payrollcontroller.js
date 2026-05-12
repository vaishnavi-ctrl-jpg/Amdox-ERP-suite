const payrollService = require("../../services/hr/payrollService");

exports.runPayroll = async (req, res, next) => {
  try {
    const result = await payrollService.runPayroll(
      req.body.month,
      req.tenant
    );

    res.json(result);
  } catch (err) {
    next(err);
  }
};