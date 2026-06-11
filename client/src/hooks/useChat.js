import { useState, useCallback } from 'react';
import api from '../utils/api';

const WELCOME = {
  id: 'welcome',
  role: 'assistant',
  content: "👋 Hi! I'm your AgentCart assistant. I can help you find products, place orders, track deliveries, or answer any questions. What are you looking for today?",
  agent: null,
};

export function useChat(cart, userId) {
  const [messages, setMessages] = useState([WELCOME]);
  const [loading, setLoading] = useState(false);
  const [activeAgent, setActiveAgent] = useState(null);
  const [escalated, setEscalated] = useState(false);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    // Build history for the API (exclude the welcome message and local IDs)
    const history = [...messages.filter(m => m.id !== 'welcome'), userMsg].map(m => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const { data } = await api.post('/api/chat', {
        messages: history,
        cart,
        userId,
      });

      setActiveAgent(data.agent);
      if (data.escalate) setEscalated(true);

      const assistantMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.reply,
        agent: data.agent,
      };
      setMessages(prev => [...prev, assistantMsg]);

    } catch (err) {
      const errMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again!',
        agent: 'error',
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }, [messages, cart, userId]);

  function resetChat() {
    setMessages([WELCOME]);
    setActiveAgent(null);
    setEscalated(false);
  }

  return { messages, loading, activeAgent, escalated, sendMessage, resetChat };
}
