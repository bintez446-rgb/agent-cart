# AgentCart 🛒🤖
**AI-Powered Multi-Agent E-Commerce Platform**
> Code-Storm 26 | Track: E-Commerce & Retail | TVCSS, DHA Suffa University

---

## What is AgentCart?

AgentCart replaces the static e-commerce experience with a team of specialized AI agents that automate the full customer journey — product discovery, recommendations, checkout, order tracking, and customer support — all through a conversational chat interface.

## Agent Architecture

| Agent | Role |
|---|---|
| **Orchestrator** | Parses intent and routes to the right sub-agent |
| **Recommendation Agent** | Suggests products based on preferences & history |
| **Order Agent** | Handles cart, checkout, and order placement |
| **Inventory & Pricing Agent** | Answers stock/price queries, applies discounts |
| **Order Tracking Agent** | Proactive order status updates |
| **Support & Escalation Agent** | FAQs, returns, sentiment-based escalation |

## Tech Stack

- **Frontend:** React 18, Tailwind CSS, Vite
- **Backend:** Node.js, Express.js
- **AI:** Groq API (`llama-3.3-70b-versatile`)
- **Database:** MongoDB Atlas (JSON seed data included for local demo)
- **Deployment:** Vercel (frontend) + Railway (backend)

---

## Getting Started

### Prerequisites
- Node.js >= 18
- An Anthropic API key → [console.anthropic.com](https://console.anthropic.com)

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/agentcart.git
cd agentcart
```

### 2. Install all dependencies
```bash
npm run install:all
```

### 3. Configure environment variables

**Server** — create `server/.env`:
```env
PORT=5000
GROQ_API_KEY=your_groq_api_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Client** — create `client/.env`:
```env
VITE_API_URL=http://localhost:5000
```

### 4. Run the app
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

---

## Project Structure

```
agentcart/
├── client/                     # React frontend (Vite + Tailwind)
│   └── src/
│       ├── components/         # Reusable UI components
│       │   ├── ChatWidget.jsx  # Main chat interface
│       │   ├── ProductCard.jsx
│       │   ├── CartDrawer.jsx
│       │   └── Navbar.jsx
│       ├── pages/              # Route-level pages
│       │   ├── Home.jsx
│       │   ├── Products.jsx
│       │   ├── Orders.jsx
│       │   └── AdminDashboard.jsx
│       ├── hooks/              # Custom React hooks
│       │   └── useChat.js
│       └── utils/
│           └── api.js          # Axios instance
│
└── server/                     # Node.js + Express backend
    ├── agents/                 # One file per AI agent
    │   ├── orchestrator.js
    │   ├── recommendation.js
    │   ├── order.js
    │   ├── inventory.js
    │   ├── tracking.js
    │   └── support.js
    ├── routes/                 # Express routers
    │   ├── chat.js
    │   ├── products.js
    │   ├── orders.js
    │   └── users.js
    ├── middleware/
    │   └── auth.js
    ├── data/
    │   └── seed.js             # Demo product & order data
    ├── utils/
    │   └── claudeClient.js     # Anthropic SDK wrapper
    └── index.js                # Entry point
```

---

## Demo Script (for 3-min video)

1. Open homepage → chat widget appears
2. Type: *"I'm looking for a laptop under Rs. 80,000"* → Recommendation Agent responds with 3 products
3. Type: *"Add the second one to my cart"* → Order Agent confirms cart update
4. Type: *"Is it in stock?"* → Inventory Agent confirms availability
5. Type: *"Checkout"* → Order Agent walks through address + payment
6. Type: *"Where's my order #1234?"* → Tracking Agent gives live status
7. Type: *"I want to return it"* → Support Agent handles the return request
8. Switch to Admin Dashboard → show agent logs and conversation analytics

---

## Deployment

### Frontend → Vercel
```bash
cd client && npm run build
# Push to GitHub → connect repo on vercel.com → auto-deploys
```

### Backend → Railway
```bash
# Push server/ to GitHub → connect on railway.app
# Add environment variables in Railway dashboard
```

---

## Team
Built for Code-Storm 26 by [Your Team Name] at DHA Suffa University.
