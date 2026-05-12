const useMock = true

const GRN = useMock
  ? require('../mocks/grnMock')
  : require('../models/GoodsReceipt')

const Inventory = useMock
  ? require('../mocks/inventoryMock')
  : require('../models/Inventory')

// CREATE GRN
const createGRN = async (req, res, next) => {
  try {
    console.log("BODY:", req.body)    //corrected 
    if (!req.body.items) {
      return res.status(400).json({
        success: false,
        message: "Items are required"
      })
    }

    const grn = await GRN.create(req.body)

    for (let item of req.body.items) {
      await Inventory.create({
        tenantId: req.body.tenantId,
        productId: item.productId,
        quantity: item.receivedQty
      })
    }

    res.status(201).json({ success: true, data: grn })
  } catch (err) {
    next(err)
  }
}

// GET GRNs
const getGRN = async (req, res, next) => {
  try {
    const data = await GRN.find()
    res.status(200).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

module.exports = { createGRN, getGRN }