const express = require('express')
const router = express.Router()

const { createGRN, getGRN } = require('../controllers/grnController')

router.post('/', createGRN)
router.get('/', getGRN)

module.exports = router