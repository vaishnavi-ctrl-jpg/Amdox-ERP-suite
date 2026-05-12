const express = require('express')
const router = express.Router()

const { createInventory, getInventory } = require('../controllers/inventoryController')

router.post('/', createInventory)
router.get('/', getInventory)

module.exports = router