const useMock = true

const Inventory = useMock
  ? require('../mocks/inventoryMock')
  : require('../models/Inventory')

// ADD item
const createInventory = async (req, res, next) => {
  try {
    const item = await Inventory.create(req.body)
    res.status(201).json({ success: true, data: item })
  } catch (err) {
    next(err)
  }
}

// GET items
const getInventory = async (req, res, next) => {
  try {
    const data = await Inventory.find()
    res.status(200).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

module.exports = { createInventory, getInventory }