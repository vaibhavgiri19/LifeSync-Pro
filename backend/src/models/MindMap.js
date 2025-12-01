const mongoose = require('mongoose');

const MindMapSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  topic: String,
  nodes: { type: Array, default: [] },
  edges: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MindMap', MindMapSchema);
