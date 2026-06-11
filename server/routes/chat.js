const express = require('express');
const router = express.Router();

const { orchestrate } = require('../agents/orchestrator');
const { recommend }    = require('../agents/recommendation');
const { handleOrder }  = require('../agents/order');
const { checkInventory } = require('../agents/inventory');
const { trackOrder }   = require('../agents/tracking');
const { handleSupport } = require('../agents/support');
const { streamClaude } = require('../utils/claudeClient');

/**
 * POST /api/chat
 * Body: {
 *   messages: [{role: 'user'|'assistant', content: string}],
 *   cart:     { items: [{productId, name, price, qty}] },
 *   userId:   string
 * }
 */
router.post('/', async (req, res) => {
  try {
    const { messages = [], cart = { items: [] }, userId = 'u001' } = req.body;

    if (!messages.length) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const latestMessage = messages[messages.length - 1]?.content || '';

    // Step 1: Orchestrator classifies intent
    const agentName = await orchestrate(messages);
    console.log(`[Router] Intent classified → ${agentName}`);

    // Step 2: Dispatch to the right agent
    let reply = '';
    let shouldEscalate = false;

    switch (agentName) {
      case 'recommendation':
        reply = await recommend(messages, latestMessage);
        break;
      case 'order':
        reply = await handleOrder(messages, cart);
        break;
      case 'inventory':
        reply = await checkInventory(messages, latestMessage);
        break;
      case 'tracking':
        reply = await trackOrder(messages, latestMessage, userId);
        break;
      case 'support': {
        const result = await handleSupport(messages);
        reply = result.response;
        shouldEscalate = result.shouldEscalate;
        break;
      }
      default:
        reply = await recommend(messages, latestMessage);
    }

    res.json({ reply, agent: agentName, escalate: shouldEscalate });

  } catch (err) {
    console.error('[Chat Route] Error:', err.message);
    res.status(500).json({ error: 'Agent error. Please try again.' });
  }
});

/**
 * POST /api/chat/stream
 * Streams the response using Server-Sent Events (SSE)
 */
router.post('/stream', async (req, res) => {
  try {
    const { messages = [] } = req.body;

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const agentName = await orchestrate(messages);
    res.write(`data: ${JSON.stringify({ type: 'agent', agent: agentName })}\n\n`);

    await streamClaude(
      'You are a helpful e-commerce assistant for AgentCart. Be concise and friendly.',
      messages,
      (chunk) => {
        res.write(`data: ${JSON.stringify({ type: 'chunk', text: chunk })}\n\n`);
      }
    );

    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();

  } catch (err) {
    console.error('[Stream Route] Error:', err.message);
    res.write(`data: ${JSON.stringify({ type: 'error', message: 'Stream error' })}\n\n`);
    res.end();
  }
});

module.exports = router;
