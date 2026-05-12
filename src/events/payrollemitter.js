const EventEmitter = require('events')

class PayrollEmitter extends EventEmitter {}

module.exports = new PayrollEmitter()