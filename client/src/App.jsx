import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import ChatWidget from './components/ChatWidget';
import Toast from './components/Toast';
import Home from './pages/Home';
import Products from './pages/Products';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  const [cart, setCart] = useState({ items: [] });
  const [cartOpen, setCartOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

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
    <AuthProvider>
      <ToastProvider>
        <div className="min-h-screen">
          <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
          <Toast />

      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onCheckoutClick={() => {
          setCartOpen(false);
          setChatOpen(true);
        }}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>

      {/* Chat widget floats on every page */}
      <ChatWidget cart={cart} userId="u001" open={chatOpen} setOpen={setChatOpen} />
    </div>
      </ToastProvider>
    </AuthProvider>
  );
}
