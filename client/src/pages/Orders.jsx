import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const STATUS_STYLES = {
  processing: 'bg-yellow-100 text-yellow-700',
  shipped:    'bg-blue-100 text-blue-700',
  delivered:  'bg-green-100 text-green-700',
  cancelled:  'bg-red-100 text-red-700',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    api.get(`/api/orders?userId=${user.id}`)
      .then(r => setOrders(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="text-center text-gray-400 py-16">Loading orders...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center text-gray-400 py-16">No orders yet. Start shopping!</div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="font-bold text-gray-900">{order.id}</span>
                  <span className="text-gray-400 text-sm ml-3">Placed {order.placedAt}</span>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-700'}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              <div className="text-sm text-gray-600 mb-3">
                {order.items.map((item, i) => (
                  <span key={i}>{item.productId} ×{item.qty}{i < order.items.length - 1 ? ', ' : ''}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-brand">Rs. {order.total.toLocaleString()}</span>
                {order.estimatedDelivery && (
                  <span className="text-xs text-gray-500">Est. delivery: {order.estimatedDelivery}</span>
                )}
                {order.deliveredAt && (
                  <span className="text-xs text-green-600">Delivered: {order.deliveredAt}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
