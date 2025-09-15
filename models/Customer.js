
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, index: true, unique: true, sparse: true },
  phone: { type: String },
  totalSpend: { type: Number, default: 0 },
  visitsCount: { type: Number, default: 0 },
  lastVisit: { type: Date },
  tags: [String], 
  metadata: mongoose.Schema.Types.Mixed,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Customer', customerSchema);
