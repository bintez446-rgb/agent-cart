import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import Products from './pages/Products';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [cart, setCart] = useState({ items: [] });
  const [cartOpen, setCartOpen] = useState(false);

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.items.find(i => i.productId === product.id);
      if (existing) {
        return { items: prev.items.map(i => i.productId === product.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { items: [...prev.items, { productId: product.id, name: product.name, price: product.price, qty: 1 }] };
    });
  }

  function removeFromCart(productId) {
    setCart(prev => ({ items: prev.items.filter(i => i.productId !== productId) }));
  }

  const cartCount = cart.items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen">
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>

      {/* Chat widget floats on every page */}
      <ChatWidget cart={cart} userId="u001" />
    </div>
  );
}
