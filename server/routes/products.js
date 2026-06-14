const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, requireRole } = require('../middleware/auth');

// POST /api/products - create new product (admin only)
router.post('/', auth, requireRole('admin'), async (req, res) => {
  try {
    const { name, category, price, stock, description } = req.body;
    if (!name || !price) return res.status(400).json({ error: 'name and price are required' });
    
    const numPrice = Number(price);
    if (isNaN(numPrice) || numPrice <= 0) return res.status(400).json({ error: 'price must be a positive number' });
    
    const numStock = Number(stock || 0);
    if (isNaN(numStock) || numStock < 0) return res.status(400).json({ error: 'stock must be a non-negative number' });
    
    const id = (name.replace(/[^a-zA-Z0-9]/g, '-').substring(0, 20) + '-' + Math.floor(1000 + Math.random() * 9000)).toUpperCase();
    const product = new Product({ _id: new (require('mongoose').Types.ObjectId)(), id, name, category, price: numPrice, stock: numStock, description });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error('[Create Product] Error:', err.message);
    res.status(500).json({ error: 'Unable to create product' });
  }
});

// GET /api/products — list all products
router.get('/', async (req, res) => {
  try {
    const { q, category, maxPrice } = req.query;
    let query = {};

    if (q) {
      const regex = new RegExp(q, 'i');
      query.$or = [
        { name: { $regex: regex } },
        { description: { $regex: regex } },
        { category: { $regex: regex } },
      ];
    }
    if (category) query.category = category;
    if (maxPrice) query.price = { $lte: Number(maxPrice) };

    const products = await Product.find(query);
    res.json(products);
  } catch (err) {
    console.error('[Products Route] Error:', err.message);
    res.status(500).json({ error: 'Unable to load products' });
  }
});

// GET /api/products/categories — list unique categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (err) {
    console.error('[Categories Route] Error:', err.message);
    res.status(500).json({ error: 'Unable to load categories' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id.toUpperCase() });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    console.error('[Product Detail Route] Error:', err.message);
    res.status(500).json({ error: 'Unable to load product' });
  }
});

module.exports = router;