const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { auth, requireRole } = require('../middleware/auth');

// GET /api/orders?userId=u001
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId is required' });
    const orders = await Order.find({ userId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/admin/list - admin only: list all orders
router.get('/admin/list', auth, requireRole('admin'), async (req, res) => {
  try {
    const orders = await Order.find().sort({ placedAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id.toUpperCase() });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/admin/list - admin only: list all orders
router.get('/admin/list', auth, requireRole('admin'), async (req, res) => {
  try {
    const orders = await Order.find().sort({ placedAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/orders — place new order
router.post('/', async (req, res) => {
  try {
    const { userId, items, address, paymentMethod } = req.body;
    if (!userId || !items?.length) {
      return res.status(400).json({ error: 'userId and items are required' });
    }
    
    const total = items.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const newOrder = new Order({
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      userId,
      items,
      total,
      address: address || 'Not provided',
      paymentMethod: paymentMethod || 'Cash on Delivery'
    });
    
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;