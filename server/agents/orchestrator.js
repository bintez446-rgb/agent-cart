const { callClaude } = require('../utils/claudeClient');

const SYSTEM_PROMPT = `You are the Orchestrator for AgentCart, an AI-powered e-commerce platform.
Your ONLY job is to read the customer's latest message and conversation history, then respond with a 
JSON object classifying which agent should handle the request.

Respond ONLY with valid JSON — no explanation, no markdown, no extra text.

Output format:
{
  "agent": "<agent_name>",
  "reason": "<one sentence why>"
}

Agent options:
- "recommendation"  → customer wants product suggestions, browsing help, or comparisons
- "order"           → customer wants to add to cart, remove from cart, checkout, or place an order
- "inventory"       → customer asks about stock availability, price, or active discounts
- "tracking"        → customer asks about an existing order's status, location, or delivery date
- "support"         → customer has a complaint, wants a return/refund, or asks a general FAQ
- "recommendation"  → default when intent is unclear (prefer recommending products)

Examples:
"Show me laptops under 80000" → recommendation
"Add that to my cart" → order
"Is the keyboard in stock?" → inventory
"Where is my order ORD-1002?" → tracking
"I want to return my headphones" → support
"What payment methods do you accept?" → support
`;

/**
 * Classify the customer's intent and return the target agent name.
 * @param {Array} messages - Full conversation history
 * @returns {string} - Agent name
 */
async function orchestrate(messages) {
  try {
    const raw = await callClaude(SYSTEM_PROMPT, messages);
    // Strip markdown fences if model adds them
    const clean = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    return parsed.agent || 'recommendation';
  } catch (err) {
    console.error('[Orchestrator] Classification failed:', err.message);
    return 'recommendation'; // safe fallback
  }
}

module.exports = { orchestrate };
