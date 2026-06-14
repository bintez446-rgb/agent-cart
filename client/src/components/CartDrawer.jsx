import React from 'react';

export default function CartDrawer({ cart, open, onClose, onRemove, onCheckoutClick }) {
  const total = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <>
      {/* Overlay */}
      {open && <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-96 max-w-full bg-white z-50 shadow-2xl transform transition-transform ${open ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-bold text-lg">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-900 text-xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.items.length === 0 ? (
            <div className="text-center text-gray-400 mt-16">
              <p className="text-4xl mb-2">🛒</p>
              <p>Your cart is empty</p>
              <p className="text-sm mt-1">Ask the chat assistant to add products!</p>
            </div>
          ) : (
            cart.items.map(item => (
              <div key={item.productId} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-gray-500 text-xs">x{item.qty} × Rs. {item.price.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">Rs. {(item.price * item.qty).toLocaleString()}</p>
                  <button onClick={() => onRemove(item.productId)} className="text-red-400 hover:text-red-600 text-xs mt-1">Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.items.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-brand text-lg">Rs. {total.toLocaleString()}</span>
            </div>
            <button onClick={onCheckoutClick} className="w-full bg-brand text-white py-3 rounded-xl font-semibold hover:bg-brand-dark transition-colors">
              Checkout via Chat →
            </button>
            <p className="text-center text-gray-400 text-xs mt-2">Open the chat widget to complete checkout</p>
          </div>
        )}
      </div>
    </>
  );
}
