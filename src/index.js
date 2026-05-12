

const express = require('express')
const employeeRoutes = require('./routes/employeeRoutes')
const attendanceRoutes = require('./routes/attendanceRoutes')
const leaveRoutes = require('./routes/leaveRoutes')
const payrollRoutes = require('./routes/payrollRoutes')
const inventoryRoutes = require('./routes/inventoryRoutes')
const grnRoutes = require('./routes/grnRoutes')
const journalRoutes = require('./routes/journalRoutes')
require('./services/common/notificationservice')
require('./services/common/auditservice')



const app = express()



app.get('/check', (req, res) => {
  res.send('Check route working')
})


app.post('/test', (req, res) => {                   //added
  console.log("TEST BODY:", req.body)
  res.json({ received: req.body })
})
app.use(express.json())


app.use('/api/employees', employeeRoutes)
app.use('/api/attendance', attendanceRoutes)
app.use('/api/leaves', leaveRoutes)
app.use('/api/payroll', payrollRoutes)
app.use('/api/inventory', inventoryRoutes)
app.use('/api/grn', grnRoutes)
app.use('/api/journal', journalRoutes)


const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const tenantRoutes = require('./routes/tenantRoutes')

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/tenants', tenantRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' })
})

app.use((err, req, res, next) => {
  console.error(" ERROR:", err)   // 👈 IMPORTANT

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message,
    stack: err.stack   // 👈 temporary (for debugging)
  })
})

app.listen(5000, () => console.log('Server running on port 5000'))
