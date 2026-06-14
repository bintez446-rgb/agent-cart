const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  id: { type: String, unique: true, required: true },
  userId: String,
  items: [{
    productId: String,
    name: String,
    price: Number,
    qty: Number
  }],
  total: Number,
  address: String,
  paymentMethod: { type: String, default: 'Cash on Delivery' },
  status: { type: String, enum: ['processing', 'shipped', 'delivered', 'cancelled'], default: 'processing' },
  placedAt: { type: Date, default: Date.now },
  estimatedDelivery: Date,
  deliveredAt: Date
});

module.exports = mongoose.model('Order', orderSchema);