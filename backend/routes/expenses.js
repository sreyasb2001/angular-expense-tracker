const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense'); // Import Mongoose model

// GET all expenses
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new expense
router.post('/', async (req, res) => {
  try {
    const expense = new Expense(req.body);
    const savedExpense = await expense.save();
    res.status(201).json(savedExpense);
  } catch (err) {
    console.error('❌ Error saving expense:', err.message);
    res.status(400).json({ error: err.message });
  }
});

// PUT (update) expense by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedExpense) return res.status(404).json({ message: 'Expense not found' });
    res.json(updatedExpense);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/all', async (req, res) => {
  try {
    await Expense.deleteMany({});
    res.json({ message: 'All expenses deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE expense by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
    if (!deletedExpense) return res.status(404).json({ message: 'Expense not found' });
    res.json(deletedExpense);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


module.exports = router;