const express = require('express')
const router = express.Router()

const { userController } = require('../controllers/userController')
const authMiddleware = require('../middleware/auth.middleware')

router.get('/test', (req, res) => {
  res.send('User route working')
})

router.post('/',  authMiddleware, userController.create)  
router.get('/',  authMiddleware,  userController.getAll)  
router.get('/:id',  authMiddleware,  userController.getById)  
router.put('/:id',  authMiddleware,  userController.update)  
router.patch('/:id/deactivate',  authMiddleware,   userController.deactivate)  
router.patch('/:id/role',  authMiddleware,  userController.assignRole)  

module.exports = router