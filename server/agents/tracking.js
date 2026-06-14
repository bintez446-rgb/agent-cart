const { callClaude } = require('../utils/claudeClient');
const { getOrderById, getOrdersByUser, getProductById } = require('../utils/db');

const SYSTEM_PROMPT = `You are the Order Tracking Agent for AgentCart.
Your job is to give customers clear, reassuring updates about their orders.

Guidelines:
- Be empathetic and proactive — if there's a delay, acknowledge it and apologise.
- Always mention the order ID, current status, and next expected action.
- Status meanings:
    * "processing"  → order confirmed, being picked and packed (1–2 business days)
    * "shipped"     → dispatched, in transit with courier
    * "delivered"   → successfully delivered
    * "cancelled"   → order was cancelled
- If the customer doesn't mention an order ID, check the ORDER CONTEXT for their recent orders.
- If no orders found, politely say so and offer to help them place a new order.
- Keep responses friendly and under 5 sentences.

You will receive an ORDER CONTEXT block with the customer's order data.
`;

/**
 * Run the tracking agent.
 * @param {Array}  messages      - Conversation history
 * @param {string} latestMessage - Customer's latest message
 * @param {string} userId        - Current user ID
 * @returns {string} - Agent response
 */
async function trackOrder(messages, latestMessage, userId = 'u001') {
  const orderIdMatch = latestMessage.match(/ORD-?\d+/i);
  let orders = [];

  if (orderIdMatch) {
    const order = await getOrderById(orderIdMatch[0].toUpperCase());
    if (order) orders = [order];
  } else {
    orders = await getOrdersByUser(userId);
  }

  const enrichedOrders = await Promise.all(orders.map(async (o) => {
    const itemNames = await Promise.all(o.items.map(async (i) => {
      const product = await getProductById(i.productId);
      return `${product ? product.name : i.productId} x${i.qty}`;
    }));
    return { ...o, itemList: itemNames.join(', ') };
  }));

  const orderContext = enrichedOrders.length > 0
    ? `ORDER CONTEXT:\n${enrichedOrders.map(o =>
        `- Order ${o.id} | Status: ${o.status} | Items: ${o.itemList} | Total: Rs. ${o.total.toLocaleString()} | Placed: ${o.placedAt}${o.estimatedDelivery ? ` | Est. Delivery: ${o.estimatedDelivery}` : ''}${o.deliveredAt ? ` | Delivered: ${o.deliveredAt}` : ''}`
      ).join('\n')}\n\n`
    : 'ORDER CONTEXT: No orders found for this customer.\n\n';

  const messagesWithContext = [
    { role: 'user', content: orderContext + 'Answer the customer\'s tracking question.' },
    { role: 'assistant', content: 'I have the order information ready.' },
    ...messages,
  ];

  return await callClaude(SYSTEM_PROMPT, messagesWithContext);
}

module.exports = { trackOrder };
