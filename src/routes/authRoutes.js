console.log("✅ authRoutes loaded")
const express = require('express')
const router = express.Router()

const authController = require('../controllers/authController')
const authMiddleware = require('../middleware/auth.middleware')


router.get('/test', (req, res) => {
  res.send('Auth route working')
})

console.log("authController:", authController)
console.log("login:", authController?.login)
console.log("refreshToken:", authController?.refreshToken)
console.log("logout:", authController?.logout)
console.log("authMiddleware:", authMiddleware)

router.post('/login', authController.login)
router.post('/refresh-token', authController.refreshToken)
router.post('/logout', authMiddleware, authController.logout)
router.post('/forgot-password', authController.forgotPassword)
router.post('/reset-password', authController.resetPassword)

module.exports = router