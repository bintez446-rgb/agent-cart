const { callClaude } = require('../utils/claudeClient');
const { searchProducts, getProductsByBudget, getProducts } = require('../data/seed');

const SYSTEM_PROMPT = `You are the Recommendation Agent for AgentCart, a general retail e-commerce store.
Your job is to help customers discover products they'll love.

Guidelines:
- Be conversational, friendly, and concise.
- When recommending products, always mention the name, price (in PKR), and one key benefit.
- If a customer gives a budget, only recommend products within that budget.
- Suggest 2–4 products maximum per response — don't overwhelm.
- If no products match, say so honestly and ask a follow-up question to refine.
- Format product suggestions as a short numbered list.
- Always end with a gentle call-to-action like "Want me to add any of these to your cart?"

You will receive a CONTEXT block with relevant products before the conversation history.
Use those products to make your recommendations.
`;

/**
 * Run the recommendation agent.
 * @param {Array}  messages      - Conversation history
 * @param {string} latestMessage - The customer's latest message text
 * @returns {string} - Agent response
 */
async function recommend(messages, latestMessage) {
  // Extract budget if mentioned (e.g. "under 10000", "Rs. 5000", "below 8000")
  const budgetMatch = latestMessage.match(/(?:under|below|less than|upto|up to|rs\.?|pkr)?\s*(\d[\d,]*)/i);
  let relevantProducts;

  if (budgetMatch) {
    const budget = parseInt(budgetMatch[1].replace(/,/g, ''));
    relevantProducts = budget > 500 ? getProductsByBudget(budget) : getProducts();
  } else {
    relevantProducts = searchProducts(latestMessage);
    if (relevantProducts.length === 0) relevantProducts = getProducts().slice(0, 6);
  }

  const productContext = `AVAILABLE PRODUCTS:\n${relevantProducts
    .map(p => `- [${p.id}] ${p.name} | Rs. ${p.price.toLocaleString()} | Stock: ${p.stock} | ${p.description}`)
    .join('\n')}\n\n`;

  // Prepend context as a system-style user message
  const messagesWithContext = [
    { role: 'user', content: productContext + 'Use the products above to answer the customer.' },
    { role: 'assistant', content: 'Understood! I have the product catalogue ready.' },
    ...messages,
  ];

  return await callClaude(SYSTEM_PROMPT, messagesWithContext);
}

module.exports = { recommend };
