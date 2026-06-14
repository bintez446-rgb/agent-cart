const express = require('express');
const cors = require('cors');


app.use(cors({
  origin: [
    'http://localhost:5173',
    process.env.CLIENT_URL
  ],
  credentials: true
}));
const mongoose = require('mongoose');

const chatRoutes = require('../routes/chat');
const productRoutes = require('../routes/products');
const orderRoutes = require('../routes/orders');
const userRoutes = require('../routes/users');

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use('/api/chat', chatRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// IMPORTANT: no app.listen()

module.exports = app;