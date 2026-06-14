import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';
import { validatePrice, validateStock } from '../utils/validation';

const AGENT_COLORS = {
  recommendation: 'bg-purple-500',
  order:          'bg-blue-500',
  inventory:      'bg-yellow-500',
  tracking:       'bg-green-500',
  support:        'bg-red-500',
};

// Mock analytics data (in production, fetch from a /api/admin/stats endpoint)
const MOCK_STATS = {
  totalChats: 142,
  ordersPlaced: 37,
  escalations: 5,
  avgResponseMs: 1240,
  agentUsage: [
    { agent: 'recommendation', count: 62, pct: 44 },
    { agent: 'order',          count: 28, pct: 20 },
    { agent: 'support',        count: 24, pct: 17 },
    { agent: 'tracking',       count: 18, pct: 13 },
    { agent: 'inventory',      count: 10, pct: 7 },
  ],
  recentLogs: [
    { id: 1, user: 'Ahmed K.', agent: 'recommendation', message: 'Show me laptops under 80000', time: '2 min ago' },
    { id: 2, user: 'Sara R.',  agent: 'order',          message: 'Add the headphones to my cart', time: '5 min ago' },
    { id: 3, user: 'Guest',    agent: 'tracking',       message: 'Where is my order ORD-1002?', time: '8 min ago' },
    { id: 4, user: 'Ali M.',   agent: 'support',        message: 'I want to return my purchase', time: '14 min ago', escalated: true },
    { id: 5, user: 'Hina S.',  agent: 'inventory',      message: 'Is the keyboard in stock?', time: '21 min ago' },
  ],
};

const AGENT_LABELS = {
  recommendation: 'Recommender',
  order: 'Order Agent',
  inventory: 'Inventory',
  tracking: 'Tracking',
  support: 'Support',
};

export default function AdminDashboard() {
  const stats = MOCK_STATS;
  const { addToast } = useToast();

  const statCards = [
    { label: 'Total Conversations', value: stats.totalChats, icon: '💬', color: 'text-blue-600' },
    { label: 'Orders Placed via Chat', value: stats.ordersPlaced, icon: '📦', color: 'text-green-600' },
    { label: 'Escalations Flagged', value: stats.escalations, icon: '🔔', color: 'text-red-600' },
    { label: 'Avg Agent Response', value: `${stats.avgResponseMs}ms`, icon: '⚡', color: 'text-purple-600' },
  ];

  const [tab, setTab] = useState('overview');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({ name: '', category: '', price: '', stock: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (tab === 'items') loadProducts();
    if (tab === 'orders') loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  async function loadProducts() {
    try {
      setLoading(true);
      const res = await api.get('/api/products');
      setProducts(res.data || []);
    } catch (err) {
      const msg = 'Failed to load products';
      setError(msg);
      addToast(msg, 'error');
    } finally { setLoading(false); }
  }

  async function loadOrders() {
    try {
      setLoading(true);
      const res = await api.get('/api/orders/admin/list');
      setOrders(res.data || []);
    } catch (err) {
      const msg = 'Failed to load orders';
      setError(msg);
      addToast(msg, 'error');
    } finally { setLoading(false); }
  }

  async function createProduct(e) {
    e.preventDefault();
    setError(null);

    if (!form.name) {
      setError('Product name is required');
      addToast('Product name is required', 'error');
      return;
    }

    if (!form.price) {
      setError('Price is required');
      addToast('Price is required', 'error');
      return;
    }

    if (!validatePrice(form.price)) {
      setError('Price must be a positive number');
      addToast('Price must be a positive number', 'error');
      return;
    }

    if (form.stock && !validateStock(form.stock)) {
      setError('Stock must be a non-negative number');
      addToast('Stock must be a non-negative number', 'error');
      return;
    }

    try {
      setLoading(true);
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock || 0) };
      const res = await api.post('/api/products', payload);
      setProducts(prev => [res.data, ...prev]);
      setForm({ name: '', category: '', price: '', stock: '', description: '' });
      addToast('Product added successfully!', 'success');
    } catch (err) {
      const msg = err?.response?.data?.error || 'Create failed';
      setError(msg);
      addToast(msg, 'error');
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">● Live</span>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4">
            <span className="text-2xl">{s.icon}</span>
            <p className={`text-2xl font-bold mt-2 ${s.color}`}>{s.value}</p>
            <p className="text-gray-500 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Agent usage breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold mb-4">Agent Usage Breakdown</h2>
          <div className="space-y-3">
            {stats.agentUsage.map(a => (
              <div key={a.agent}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{AGENT_LABELS[a.agent]}</span>
                  <span className="text-gray-500">{a.count} chats ({a.pct}%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${AGENT_COLORS[a.agent]}`}
                    style={{ width: `${a.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent conversation logs */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold mb-4">Recent Conversations</h2>
          <div className="space-y-3">
            {stats.recentLogs.map(log => (
              <div key={log.id} className="flex items-start gap-3 text-sm">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${AGENT_COLORS[log.agent]}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">{log.user}</span>
                    {log.escalated && <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded">Escalated</span>}
                  </div>
                  <p className="text-gray-500 text-xs truncate">{log.message}</p>
                </div>
                <span className="text-gray-400 text-xs flex-shrink-0">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Admin tabs */}
      <div className="mt-6 bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setTab('overview')} className={`px-3 py-1 rounded ${tab==='overview'?'bg-brand text-white':'text-gray-600'}`}>Overview</button>
          <button onClick={() => setTab('items')} className={`px-3 py-1 rounded ${tab==='items'?'bg-brand text-white':'text-gray-600'}`}>Items</button>
          <button onClick={() => setTab('orders')} className={`px-3 py-1 rounded ${tab==='orders'?'bg-brand text-white':'text-gray-600'}`}>Orders</button>
        </div>

        {tab === 'overview' && (
          <div>Use the tabs to manage items and view orders.</div>
        )}

        {tab === 'items' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Add Item</h3>
              <form onSubmit={createProduct} className="space-y-3">
                <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full p-2 border rounded" />
                <input placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="w-full p-2 border rounded" />
                <input placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="w-full p-2 border rounded" />
                <input placeholder="Stock" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} className="w-full p-2 border rounded" />
                <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="w-full p-2 border rounded" />
                {error && <div className="text-red-600">{error}</div>}
                <div>
                  <button className="bg-brand text-white px-4 py-2 rounded" disabled={loading}>{loading? 'Adding...' : 'Add Item'}</button>
                </div>
              </form>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Items</h3>
              {loading && <div>Loading...</div>}
              {!loading && products.length === 0 && <div className="text-gray-500">No items</div>}
              <div className="space-y-3">
                {products.map(p => (
                  <div key={p.id} className="border rounded p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-sm text-gray-500">{p.category} • ₹{p.price}</div>
                      </div>
                      <div className="text-sm text-gray-600">Stock: {p.stock}</div>
                    </div>
                    <div className="text-sm text-gray-700 mt-2">{p.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div>
            <h3 className="font-semibold mb-3">Orders</h3>
            {loading && <div>Loading...</div>}
            {!loading && orders.length === 0 && <div className="text-gray-500">No orders</div>}
            <div className="space-y-3">
              {orders.map(o => (
                <div key={o.id} className="border rounded p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{o.id} — {o.userId}</div>
                      <div className="text-sm text-gray-500">Status: {o.status}</div>
                    </div>
                    <div className="text-sm">₹{o.total}</div>
                  </div>
                  <div className="text-sm text-gray-700 mt-2">Items: {o.items.map(i=>`${i.name} x${i.qty}`).join(', ')}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
