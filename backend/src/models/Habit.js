const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  habitName: String,
  frequency: { type: String, enum: ['daily','weekly','monthly'], default: 'daily' },
  streak: { type: Number, default: 0 },
  log: [{ date: Date }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Habit', HabitSchema);
