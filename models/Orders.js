
const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  
  amount: { type: Number, required: true },
  items: [{ type: String }], 
  
  createdAt: { type: Date, default: Date.now },
  metadata: mongoose.Schema.Types.Mixed 
});

module.exports = mongoose.model('Order', orderSchema);
