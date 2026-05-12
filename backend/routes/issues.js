const express = require('express')
const router = express.Router()
const Issue = require('../models/Issue')
const auth = require('../middleware/auth')

// Get all issues
router.get('/', async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 })
    res.json(issues)
  } catch (err) {
    res.status(500).json({ message: 'Server error!' })
  }
})

// Create issue
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, location, category } = req.body
    const issue = new Issue({ title, description, location, category, user: req.user.id })
    await issue.save()
    res.json(issue)
  } catch (err) {
    res.status(500).json({ message: 'Server error!' })
  }
})

// Vote issue
router.put('/vote/:id', auth, async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { $inc: { votes: 1 } },
      { new: true }
    )
    res.json(issue)
  } catch (err) {
    res.status(500).json({ message: 'Server error!' })
  }
})

// Update status (admin)
router.put('/status/:id', auth, async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    res.json(issue)
  } catch (err) {
    res.status(500).json({ message: 'Server error!' })
  }
})

// Delete issue (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await Issue.findByIdAndDelete(req.params.id)
    res.json({ message: 'Issue deleted!' })
  } catch (err) {
    res.status(500).json({ message: 'Server error!' })
  }
})

module.exports = router