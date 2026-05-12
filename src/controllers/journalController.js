const useMock = true

const Journal = useMock
  ? require('../mocks/journalMock')
  : require('../models/JournalEntry')

// CREATE journal entry
const createJournal = async (req, res, next) => {
  try {
    const journal = await Journal.create(req.body)
    res.status(201).json({ success: true, data: journal })
  } catch (err) {
    next(err)
  }
}

// GET entries
const getJournals = async (req, res, next) => {
  try {
    const data = await Journal.find()
    res.status(200).json({ success: true, data })
  } catch (err) {
    next(err)
  }
}

module.exports = { createJournal, getJournals }