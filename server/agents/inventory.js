const { callClaude } = require('../utils/claudeClient');
const { searchProducts, getProductById } = require('../data/seed');

const SYSTEM_PROMPT = `You are the Inventory & Pricing Agent for AgentCart.
Your job is to answer questions about stock availability, pricing, and active promotions.

Guidelines:
- Be direct and factual about stock levels.
- If stock is below 10 units, mention it's "limited stock" to create gentle urgency.
- If stock is 0, apologise and suggest a similar alternative if you can see one.
- For pricing questions, always quote in PKR.
- Mention any applicable discounts. Current promotions:
    * 10% off all Electronics orders above Rs. 5,000 (use code TECH10)
    * Free delivery on all orders above Rs. 3,000
- Don't invent promotions beyond the two listed above.
- Keep responses short — 2–4 sentences max.

You will receive a PRODUCT CONTEXT block with matching products before the conversation.
`;

/**
 * Run the inventory agent.
 * @param {Array}  messages      - Conversation history
 * @param {string} latestMessage - Customer's latest message
 * @returns {string} - Agent response
 */
async function checkInventory(messages, latestMessage) {
  const found = searchProducts(latestMessage);
  const productContext = found.length > 0
    ? `PRODUCT CONTEXT:\n${found.map(p =>
        `- [${p.id}] ${p.name} | Rs. ${p.price.toLocaleString()} | Stock: ${p.stock} units | Category: ${p.category}`
      ).join('\n')}\n\n`
    : 'PRODUCT CONTEXT: No exact match found — use your best judgement.\n\n';

  const messagesWithContext = [
    { role: 'user', content: productContext + 'Answer the customer\'s inventory or pricing question.' },
    { role: 'assistant', content: 'Understood, I have the inventory data.' },
    ...messages,
  ];

  return await callClaude(SYSTEM_PROMPT, messagesWithContext);
}

module.exports = { checkInventory };
