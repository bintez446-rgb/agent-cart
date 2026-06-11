const express = require('express');
const router = express.Router();
const { getUserById, users } = require('../data/seed');

// GET /api/users/:id
router.get('/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  // Don't expose sensitive fields in production
  const { id, name, email, cart } = user;
  res.json({ id, name, email, cart });
});

// PATCH /api/users/:id/cart — update cart
router.patch('/:id/cart', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  user.cart = req.body.cart || [];
  res.json({ cart: user.cart });
});

module.exports = router;
