import React, { useState, useEffect } from 'react';
import api from '../utils/api';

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

  const statCards = [
    { label: 'Total Conversations', value: stats.totalChats, icon: '💬', color: 'text-blue-600' },
    { label: 'Orders Placed via Chat', value: stats.ordersPlaced, icon: '📦', color: 'text-green-600' },
    { label: 'Escalations Flagged', value: stats.escalations, icon: '🔔', color: 'text-red-600' },
    { label: 'Avg Agent Response', value: `${stats.avgResponseMs}ms`, icon: '⚡', color: 'text-purple-600' },
  ];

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
    </div>
  );
}
