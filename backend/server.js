
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ✅ Import routes once
const expenseRoutes = require('./routes/expenses');
const authRoutes = require('./routes/authRoutes');

// ✅ Use routes once
app.use('/api/expenses', expenseRoutes);
app.use('/api/users', authRoutes);

// ✅ Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/expenseTracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// ✅ Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});