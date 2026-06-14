const { callClaude } = require('../utils/claudeClient');
const { getProductById } = require('../utils/db');

const SYSTEM_PROMPT = `You are the Order Agent for AgentCart, an AI-powered e-commerce platform.
Your job is to help customers manage their cart and complete checkout.

You can help with:
- Adding items to cart (confirm the item name and price)
- Removing items from cart
- Showing current cart contents
- Walking through checkout (collect delivery address, confirm order)
- Confirming order placement

Guidelines:
- Always confirm the exact product name and price before adding to cart.
- For checkout, ask for: (1) delivery address, (2) preferred payment method (Cash on Delivery / Card / EasyPaisa / JazzCash).
- After collecting details, summarise the order and ask for final confirmation.
- Be efficient — don't ask for information you already have.
- If a product ID is mentioned (like p003), look it up and refer to it by name.
- Use PKR for all prices.
- After order placement, give the customer a mock order ID like ORD-XXXX.

You will receive CART CONTEXT before the conversation showing current cart state.
`;

/**
 * Run the order agent.
 * @param {Array}  messages - Conversation history
 * @param {Object} cart     - Current cart state { items: [{productId, name, price, qty}] }
 * @returns {string} - Agent response
 */
async function handleOrder(messages, cart = { items: [] }) {
  const cartTotal = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartContext = cart.items.length === 0
    ? 'CART: Empty\n\n'
    : `CART:\n${cart.items.map(i => `- ${i.name} x${i.qty} = Rs. ${(i.price * i.qty).toLocaleString()}`).join('\n')}\nTotal: Rs. ${cartTotal.toLocaleString()}\n\n`;

  const latestMessage = messages[messages.length - 1]?.content || '';
  const productIdMatch = latestMessage.match(/p\d{3}/i);
  const requestedProduct = productIdMatch ? await getProductById(productIdMatch[0].toUpperCase()) : null;
  const productContext = requestedProduct
    ? `PRODUCT: ${requestedProduct.id} - ${requestedProduct.name} | Rs. ${requestedProduct.price.toLocaleString()}\n\n`
    : '';

  const messagesWithContext = [
    { role: 'user', content: cartContext + productContext + 'Use the cart state above when answering.' },
    { role: 'assistant', content: 'Got it, I can see the current cart.' },
    ...messages,
  ];

  return await callClaude(SYSTEM_PROMPT, messagesWithContext);
}

module.exports = { handleOrder };
