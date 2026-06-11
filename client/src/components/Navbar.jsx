import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ cartCount, onCartClick }) {
  const { pathname } = useLocation();
  const navLink = (to, label) => (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors ${pathname === to ? 'text-brand' : 'text-gray-600 hover:text-brand'}`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-brand">
          🛒 AgentCart
        </Link>
        <div className="flex items-center gap-6">
          {navLink('/', 'Home')}
          {navLink('/products', 'Products')}
          {navLink('/orders', 'My Orders')}
          {navLink('/admin', 'Admin')}
        </div>
        <button
          onClick={onCartClick}
          className="relative bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-dark transition-colors"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
