const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildTextFilter(q) {
  if (!q) return {};
  const escaped = escapeRegex(q);
  const regex = new RegExp(escaped, 'i');
  return {
    $or: [
      { name: regex },
      { description: regex },
      { category: regex },
    ],
  };
}

async function getProducts() {
  return Product.find().lean();
}

async function findProducts({ q, category, maxPrice } = {}) {
  const filter = {
    ...buildTextFilter(q),
  };

  if (category) filter.category = category;
  if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
    filter.price = { $lte: Number(maxPrice) };
  }

  return Product.find(filter).lean();
}

async function getProductCategories() {
  return Product.distinct('category');
}

async function searchProducts(query) {
  return Product.find(buildTextFilter(query)).lean();
}

async function getProductsByBudget(maxPrice) {
  return Product.find({ price: { $lte: Number(maxPrice) } }).lean();
}

async function getProductById(id) {
  if (!id) return null;
  return Product.findOne({ id: id.toUpperCase() }).lean();
}

async function getOrderById(id) {
  if (!id) return null;
  return Order.findOne({ id: id.toUpperCase() }).lean();
}

async function getOrdersByUser(userId) {
  return Order.find({ userId }).lean();
}

async function getUserById(id) {
  if (!id) return null;
  return User.findOne({ id }).lean();
}

module.exports = {
  getProducts,
  findProducts,
  getProductCategories,
  searchProducts,
  getProductsByBudget,
  getProductById,
  getOrderById,
  getOrdersByUser,
  getUserById,
};
