const express= require('express')
const router= express.Router()

const{ tenantController }= require('../controllers/tenantController')
const authMiddleware =require('../middleware/auth.middleware')

router.post('/', tenantController.create) // create a tenant 
router.get('/', authMiddleware, tenantController.getAll) // get all the tenants 
router.get('/:id', authMiddleware, tenantController.getById) // get the tenant by its id 
router.put('/:id', authMiddleware, tenantController.update) // update the tenant id 
router.patch('/:id/deactivate', authMiddleware, tenantController.deactivate)  // deactivate the tenant 

module.exports= router