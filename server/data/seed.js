// Demo seed data for AgentCart
// In production, replace with MongoDB queries

const products = [
  { id: "p001", name: "Wireless Noise-Cancelling Headphones", category: "Electronics", price: 12500, stock: 23, rating: 4.5, description: "Premium over-ear headphones with 30hr battery life and active noise cancellation." },
  { id: "p002", name: "Running Shoes - Men", category: "Footwear", price: 8999, stock: 40, rating: 4.3, description: "Lightweight mesh running shoes with cushioned sole. Available sizes 7–12." },
  { id: "p003", name: "Laptop Stand - Adjustable", category: "Accessories", price: 2999, stock: 55, rating: 4.7, description: "Ergonomic aluminium laptop stand, height adjustable, fits 13–17 inch laptops." },
  { id: "p004", name: "Mechanical Keyboard (TKL)", category: "Electronics", price: 6500, stock: 18, rating: 4.6, description: "Tenkeyless mechanical keyboard with Cherry MX Blue switches and RGB backlight." },
  { id: "p005", name: "Cotton Crew-Neck T-Shirt", category: "Clothing", price: 1200, stock: 120, rating: 4.2, description: "100% cotton unisex t-shirt. Available in 8 colours, sizes XS–XXL." },
  { id: "p006", name: "Stainless Steel Water Bottle 1L", category: "Kitchen", price: 1800, stock: 75, rating: 4.8, description: "Double-walled insulated bottle. Keeps drinks cold 24hr, hot 12hr." },
  { id: "p007", name: "USB-C Hub (7-in-1)", category: "Electronics", price: 3500, stock: 30, rating: 4.4, description: "7-in-1 hub: 4K HDMI, 2× USB-A, USB-C PD 100W, SD card, 3.5mm audio." },
  { id: "p008", name: "Yoga Mat - Non-Slip", category: "Sports", price: 2200, stock: 60, rating: 4.5, description: "6mm thick non-slip yoga mat with carrying strap. 183×61cm." },
  { id: "p009", name: "Desk Lamp with USB Charging", category: "Home Office", price: 2700, stock: 35, rating: 4.3, description: "LED desk lamp with 3 colour modes, touch dimmer, and built-in USB-A port." },
  { id: "p010", name: "Wireless Charging Pad", category: "Electronics", price: 1900, stock: 50, rating: 4.1, description: "10W fast wireless charger compatible with Qi-enabled smartphones." },
  { id: "p011", name: "Gaming Mouse - RGB", category: "Electronics", price: 4200, stock: 22, rating: 4.6, description: "16000 DPI optical gaming mouse, 7 programmable buttons, 50hr battery." },
  { id: "p012", name: "Backpack - 30L Laptop", category: "Bags", price: 5500, stock: 28, rating: 4.7, description: "Water-resistant 30L backpack with padded 15.6\" laptop sleeve and USB charging port." },
];

const orders = [
  { id: "ORD-1001", userId: "u001", items: [{ productId: "p001", qty: 1 }], total: 12500, status: "delivered", placedAt: "2026-06-01", deliveredAt: "2026-06-04" },
  { id: "ORD-1002", userId: "u001", items: [{ productId: "p003", qty: 1 }, { productId: "p007", qty: 1 }], total: 6499, status: "shipped", placedAt: "2026-06-08", estimatedDelivery: "2026-06-12" },
  { id: "ORD-1003", userId: "u002", items: [{ productId: "p005", qty: 3 }], total: 3600, status: "processing", placedAt: "2026-06-10" },
];

const users = [
  { id: "u001", name: "Ahmed Khan", email: "ahmed@example.com", cart: [] },
  { id: "u002", name: "Sara Raza", email: "sara@example.com", cart: [] },
];

// Helper functions
function getProducts() { return products; }
function getProductById(id) { return products.find(p => p.id === id) || null; }
function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
}
function getProductsByBudget(maxPrice) {
  return products.filter(p => p.price <= maxPrice);
}
function getOrderById(id) { return orders.find(o => o.id === id) || null; }
function getOrdersByUser(userId) { return orders.filter(o => o.userId === userId); }
function getUserById(id) { return users.find(u => u.id === id) || null; }

module.exports = {
  products, orders, users,
  getProducts, getProductById, searchProducts,
  getProductsByBudget, getOrderById, getOrdersByUser, getUserById
};
