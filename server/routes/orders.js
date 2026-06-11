const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getOrderById, getOrdersByUser, orders } = require('../data/seed');

// GET /api/orders?userId=u001 — get orders for a user
router.get('/', (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: 'userId is required' });
  res.json(getOrdersByUser(userId));
});

// GET /api/orders/:id — get single order
router.get('/:id', (req, res) => {
  const order = getOrderById(req.params.id.toUpperCase());
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

// POST /api/orders — place a new order
router.post('/', (req, res) => {
  const { userId, items, address, paymentMethod } = req.body;
  if (!userId || !items || !items.length) {
    return res.status(400).json({ error: 'userId and items are required' });
  }
  const total = items.reduce((sum, i) => sum + (i.price * i.qty), 0);
  const newOrder = {
    id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
    userId,
    items,
    total,
    address: address || 'Not provided',
    paymentMethod: paymentMethod || 'Cash on Delivery',
    status: 'processing',
    placedAt: new Date().toISOString().split('T')[0],
  };
  orders.push(newOrder); // In production, save to DB
  res.status(201).json(newOrder);
});

module.exports = router;
