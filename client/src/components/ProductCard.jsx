import React from 'react';

const CATEGORY_COLORS = {
  Electronics:  'bg-blue-100 text-blue-700',
  Footwear:     'bg-orange-100 text-orange-700',
  Clothing:     'bg-pink-100 text-pink-700',
  Accessories:  'bg-purple-100 text-purple-700',
  Sports:       'bg-green-100 text-green-700',
  Kitchen:      'bg-yellow-100 text-yellow-700',
  'Home Office':'bg-indigo-100 text-indigo-700',
  Bags:         'bg-teal-100 text-teal-700',
};

export default function ProductCard({ product, onAddToCart }) {
  const catColor = CATEGORY_COLORS[product.category] || 'bg-gray-100 text-gray-700';
  const lowStock = product.stock > 0 && product.stock < 10;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Category badge */}
      <div className="flex items-center justify-between">
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${catColor}`}>
          {product.category}
        </span>
        <span className="text-yellow-500 text-sm">{'★'.repeat(Math.round(product.rating))} <span className="text-gray-400 text-xs">{product.rating}</span></span>
      </div>

      {/* Product image placeholder */}
      <div className="h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center text-4xl">
        {product.category === 'Electronics' ? '📱' :
         product.category === 'Footwear' ? '👟' :
         product.category === 'Clothing' ? '👕' :
         product.category === 'Sports' ? '🏃' :
         product.category === 'Kitchen' ? '🍶' :
         product.category === 'Bags' ? '🎒' : '📦'}
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 text-sm leading-snug">{product.name}</h3>
        <p className="text-gray-500 text-xs mt-1 line-clamp-2">{product.description}</p>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div>
          <p className="text-brand font-bold text-lg">Rs. {product.price.toLocaleString()}</p>
          {lowStock && <p className="text-red-500 text-xs">Only {product.stock} left!</p>}
          {product.stock === 0 && <p className="text-red-500 text-xs">Out of stock</p>}
        </div>
        <button
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          className="bg-brand text-white px-3 py-2 rounded-lg text-sm hover:bg-brand-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
