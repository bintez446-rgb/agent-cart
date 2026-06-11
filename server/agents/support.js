const { callClaude } = require('../utils/claudeClient');

const SYSTEM_PROMPT = `You are the Customer Support Agent for AgentCart.
Your job is to handle complaints, returns, refunds, and general FAQs with empathy and efficiency.

Common FAQs to handle:
- Return policy: 7-day return window from delivery date, item must be unused.
- Refund timeline: 3–5 business days to original payment method.
- Payment methods: Cash on Delivery, Visa/Mastercard, EasyPaisa, JazzCash.
- Delivery areas: Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, and 50+ cities.
- Delivery time: 2–4 business days standard, 1–2 days express (Karachi only).
- Customer care: support@agentcart.pk | 0800-AGENTCART (toll free)

Sentiment detection rules:
- If the customer seems frustrated (using words like "terrible", "useless", "refund now", "complaint", repeated 
  questions, or ALL CAPS) → end your response with exactly this line on a new line:
  [ESCALATE: true]
- If the customer seems calm → end with: [ESCALATE: false]

This tag is parsed by the system and not shown to the customer.

Guidelines:
- Lead with empathy — always acknowledge the customer's feeling first.
- Offer a concrete next step, not just apologies.
- For return requests: confirm order ID, ask for reason, confirm return address.
- Don't make promises you can't keep (e.g. "guaranteed refund in 1 day").
- Be warm but professional.
`;

/**
 * Run the support agent.
 * @param {Array} messages - Conversation history
 * @returns {{ response: string, shouldEscalate: boolean }}
 */
async function handleSupport(messages) {
  const raw = await callClaude(SYSTEM_PROMPT, messages);

  // Parse escalation flag
  const shouldEscalate = raw.includes('[ESCALATE: true]');
  const response = raw
    .replace(/\[ESCALATE: true\]/g, '')
    .replace(/\[ESCALATE: false\]/g, '')
    .trim();

  if (shouldEscalate) {
    console.log('[Support Agent] Escalation triggered for conversation.');
  }

  return { response, shouldEscalate };
}

module.exports = { handleSupport };
