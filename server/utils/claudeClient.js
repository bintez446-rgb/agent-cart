const Groq = require('groq-sdk');

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = 'llama-3.3-70b-versatile';

/**
 * Send a message to Groq and get a response.
 * @param {string} systemPrompt - The agent's system prompt
 * @param {Array}  messages     - Conversation history [{role, content}]
 * @returns {string} - The assistant's text response
 */
async function callClaude(systemPrompt, messages) {
  const response = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
  });

  return response.choices[0]?.message?.content || '';
}

/**
 * Stream a Groq response, calling onChunk for each text delta.
 * @param {string}   systemPrompt
 * @param {Array}    messages
 * @param {Function} onChunk - Called with each text string chunk
 */
async function streamClaude(systemPrompt, messages, onChunk) {
  const stream = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
    stream: true,
  });

  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content || '';
    if (text) onChunk(text);
  }
}

module.exports = { callClaude, streamClaude };
