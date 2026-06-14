require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

const seedData = {
  products: [
    { id: "p001", name: "Wireless Noise-Cancelling Headphones", category: "Electronics", price: 12500, stock: 23, rating: 4.5, description: "Premium over-ear headphones with 30hr battery life and active noise cancellation." },
    { id: "p002", name: "Running Shoes - Men", category: "Footwear", price: 8999, stock: 40, rating: 4.3, description: "Lightweight mesh running shoes with cushioned sole. Available sizes 7–12." },
    { id: "p003", name: "Laptop Stand - Adjustable", category: "Accessories", price: 2999, stock: 55, rating: 4.7, description: "Ergonomic aluminium laptop stand, height adjustable, fits 13–17 inch laptops." },
    { id: "p004", name: "Mechanical Keyboard (TKL)", category: "Electronics", price: 6500, stock: 18, rating: 4.6, description: "Tenkeyless mechanical keyboard with Cherry MX Blue switches and RGB backlight." },
    { id: "p005", name: "Cotton Crew-Neck T-Shirt", category: "Clothing", price: 1200, stock: 120, rating: 4.2, description: "100% cotton unisex t-shirt. Available in 8 colours, sizes XS–XXL." },
    { id: "p006", name: "Stainless Steel Water Bottle 1L", category: "Kitchen", price: 1800, stock: 75, rating: 4.8, description: "Double-walled insulated bottle. Keeps drinks cold 24hr, hot 12hr." },
  ],
  users: [
    { id: "u001", name: "Ahmed Khan", email: "ahmed@example.com", cart: [] },
    { id: "u002", name: "Sara Raza", email: "sara@example.com", cart: [] },
  ],
  orders: [
    { id: "ORD-1001", userId: "u001", items: [{ productId: "p001", qty: 1 }], total: 12500, status: "delivered", placedAt: new Date("2026-06-01") },
  ]
};

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agentcart');
    console.log('MongoDB connected');

    await Product.deleteMany({});
    await User.deleteMany({});
    await Order.deleteMany({});
    console.log('Old data cleared');

    await Product.insertMany(seedData.products);
    await User.insertMany(seedData.users);
    await Order.insertMany(seedData.orders);
    console.log('✓ Database seeded successfully');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seedDB();