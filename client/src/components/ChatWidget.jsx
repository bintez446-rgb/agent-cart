import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';

const AGENT_LABELS = {
  recommendation: { label: 'Recommender', color: 'bg-purple-100 text-purple-700' },
  order:          { label: 'Order Agent', color: 'bg-blue-100 text-blue-700' },
  inventory:      { label: 'Inventory',   color: 'bg-yellow-100 text-yellow-700' },
  tracking:       { label: 'Tracking',    color: 'bg-green-100 text-green-700' },
  support:        { label: 'Support',     color: 'bg-red-100 text-red-700' },
};

const QUICK_PROMPTS = [
  "Show me popular products",
  "Track my order",
  "What's your return policy?",
  "Products under Rs. 3000",
];

export default function ChatWidget({ cart, userId, open: externalOpen, setOpen: externalSetOpen }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const { messages, loading, activeAgent, escalated, sendMessage, resetChat } = useChat(cart, userId);

  // Use external open state if provided, otherwise use internal state
  const open = externalOpen !== undefined ? externalOpen : internalOpen;
  const setOpen = externalSetOpen || setInternalOpen;

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Focus input when opened
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    sendMessage(input.trim());
    setInput('');
  }

  function handleQuickPrompt(prompt) {
    sendMessage(prompt);
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-brand text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-brand-dark transition-colors"
        aria-label="Open chat"
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-24px)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100">

          {/* Header */}
          <div className="bg-brand px-4 py-3 flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold text-sm">AgentCart Assistant</h3>
              <p className="text-blue-200 text-xs">
                {activeAgent
                  ? `Handled by ${AGENT_LABELS[activeAgent]?.label || activeAgent}`
                  : 'AI-powered shopping assistant'}
              </p>
            </div>
            <button
              onClick={resetChat}
              className="text-blue-200 hover:text-white text-xs underline"
            >
              New chat
            </button>
          </div>

          {/* Escalation banner */}
          {escalated && (
            <div className="bg-red-50 border-b border-red-200 px-4 py-2 text-xs text-red-700 flex items-center gap-2">
              <span>🔔</span>
              <span>Your issue has been flagged for a human agent. We'll follow up shortly.</span>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`chat-bubble flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-[80%]">
                  {msg.role === 'assistant' && msg.agent && AGENT_LABELS[msg.agent] && (
                    <span className={`text-xs px-2 py-0.5 rounded-full mb-1 inline-block ${AGENT_LABELS[msg.agent].color}`}>
                      {AGENT_LABELS[msg.agent].label}
                    </span>
                  )}
                  <div
                    className={`px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-brand text-white rounded-tr-sm'
                        : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1">
                  <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full" />
                  <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full" />
                  <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts (only show when no conversation yet) */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {QUICK_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => handleQuickPrompt(prompt)}
                  className="text-xs bg-blue-50 text-brand px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors border border-blue-200"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-gray-100 flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask me anything..."
              disabled={loading}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-brand disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="w-9 h-9 bg-brand text-white rounded-full flex items-center justify-center hover:bg-brand-dark disabled:opacity-40 transition-colors text-sm"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}
