const express = require('express');
const router = express.Router();
const { getProducts, getProductById, searchProducts } = require('../data/seed');

// GET /api/products — list all products (with optional search & category filter)
router.get('/', (req, res) => {
  const { q, category, maxPrice } = req.query;
  let results = getProducts();
  if (q) results = results.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.description.toLowerCase().includes(q.toLowerCase())
  );
  if (category) results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (maxPrice) results = results.filter(p => p.price <= Number(maxPrice));
  res.json(results);
});

// GET /api/products/categories — list unique categories
router.get('/categories', (req, res) => {
  const cats = [...new Set(getProducts().map(p => p.category))];
  res.json(cats);
});

// GET /api/products/:id — single product
router.get('/:id', (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;
