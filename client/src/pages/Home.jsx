import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../../../server/data/seed.js';

// In production fetch from API; here we import seed data directly for simplicity
const FEATURED = [
  { id: "p001", name: "Wireless Noise-Cancelling Headphones", category: "Electronics", price: 12500, stock: 23, rating: 4.5, description: "Premium over-ear headphones with 30hr battery life and active noise cancellation." },
  { id: "p003", name: "Laptop Stand - Adjustable", category: "Accessories", price: 2999, stock: 55, rating: 4.7, description: "Ergonomic aluminium laptop stand, height adjustable, fits 13–17 inch laptops." },
  { id: "p006", name: "Stainless Steel Water Bottle 1L", category: "Kitchen", price: 1800, stock: 75, rating: 4.8, description: "Double-walled insulated bottle. Keeps drinks cold 24hr, hot 12hr." },
  { id: "p012", name: "Backpack - 30L Laptop", category: "Bags", price: 5500, stock: 28, rating: 4.7, description: "Water-resistant 30L backpack with padded 15.6\" laptop sleeve and USB charging port." },
];

export default function Home({ addToCart }) {
  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-light to-blue-100 rounded-2xl p-10 mb-10 text-center">
        <h1 className="text-4xl font-bold text-brand-dark mb-3">Welcome to AgentCart</h1>
        <p className="text-gray-600 text-lg mb-6">AI-powered shopping, powered by intelligent agents. Just chat to shop.</p>
        <div className="flex gap-4 justify-center">
          <Link to="/products" className="bg-brand text-white px-6 py-3 rounded-xl font-semibold hover:bg-brand-dark transition-colors">
            Browse Products
          </Link>
          <a href="#chat-hint" className="bg-white text-brand px-6 py-3 rounded-xl font-semibold border border-brand hover:bg-blue-50 transition-colors">
            Try the Chat →
          </a>
        </div>
      </div>

      {/* Agent features */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {[
          { icon: '🤖', title: 'Smart Recommendations', desc: 'Get personalised picks based on your needs and budget.' },
          { icon: '🛍️', title: 'Chat to Order', desc: 'Add items to cart and checkout entirely through conversation.' },
          { icon: '📦', title: 'Order Tracking', desc: 'Ask about your order status anytime — no need to browse.' },
          { icon: '💬', title: '24/7 Support', desc: 'Instant answers to FAQs, returns, and complaints.' },
          { icon: '🏷️', title: 'Live Pricing', desc: 'Real-time stock and discount information on every query.' },
          { icon: '🔔', title: 'Smart Escalation', desc: 'Frustrated? We detect it and route you to a human agent.' },
        ].map(f => (
          <div key={f.title} className="bg-white rounded-xl p-4 border border-gray-200">
            <span className="text-2xl">{f.icon}</span>
            <h3 className="font-semibold mt-2 mb-1 text-sm">{f.title}</h3>
            <p className="text-gray-500 text-xs">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Featured products */}
      <h2 className="text-xl font-bold mb-4">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" id="chat-hint">
        {FEATURED.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
      </div>
    </div>
  );
}
