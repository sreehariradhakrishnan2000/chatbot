# 🧠 AI Chatbot for Investment Platform

## Overview

This project adds a **smart AI-powered chatbot** to your investment website.  
It helps users ask questions about investments, get portfolio insights, or interact with your system in natural language.  

The project includes:
- **Node.js backend (Express)** for AI APIs and RAG (Retrieval-Augmented Generation)  
- **Angular frontend** for chat UI  
- **Integration with OpenAI** (GPT models + embeddings)  
- **Support for knowledge ingestion** and personalized chat  
- Optional **email automation and AI-generated reports**

---

## 🚀 Features

✅ AI-powered chatbot using GPT models  
✅ Retrieval-Augmented Generation (RAG) — answers from your docs/FAQs  
✅ Document ingestion & embedding pipeline  
✅ Modern Angular chat UI  
✅ Scalable backend (Express + OpenAI API)  
✅ Secure API (no exposed keys)  
✅ Future-ready for personalized reports, emails, and RAG expansion.

---

## 🏗️ Architecture

```
Frontend (Angular) ──► Backend (Node.js/Express)
         │                       │
         │                       ├── OpenAI API (GPT / Embeddings)
         │                       ├── Vector Store (local JSON / Pinecone)
         │                       └── Database (for users & history)
```

---

## 🧩 Project Setup

### Prerequisites
- Node.js v18+
- npm or yarn
- Angular CLI
- OpenAI API key
- Optional: Pinecone / Qdrant

---

### Backend Setup

```bash
cd backend
npm install express axios cors dotenv
```

Create a `.env` file:

```
PORT=3000
OPENAI_API_KEY=your_openai_api_key
MODEL=gpt-4o-mini
```

Run the backend:

```bash
node server.js
```

---

### Frontend Setup

```bash
cd frontend
npm install
ng serve
```

Proxy configuration (`proxy.conf.json`):

```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false
  }
}
```

Run Angular with:
```bash
ng serve --proxy-config proxy.conf.json
```

---

## 💬 Chat Endpoints

| Endpoint | Description |
|-----------|--------------|
| `/api/chat` | Direct GPT chat |
| `/api/ingest` | Upload knowledge documents |
| `/api/ask` | Ask AI using RAG |

---

## 🤖 Email & Report Automation

Example: Monthly investment summary via AI-generated text.

Use Node.js cron job + GPT summarization + SendGrid/AWS SES to email users personalized updates.

---

## 🔐 Security Guidelines

- Never expose your API key in the frontend.
- Use HTTPS in production.
- Add authentication & rate limiting.

---

## ☁️ Deployment

- Use **Render**, **Railway**, or **Vercel** for backend hosting.  
- Add NGINX/Caddy reverse proxy for production.
- Use `.env` securely for API keys.

---

## 🧱 Roadmap

| Phase | Goal | Status |
|-------|------|--------|
| 1 | Chatbot MVP | ✅ |
| 2 | RAG-based Q&A | 🚧 |
| 3 | AI Reports | 🔜 |
| 4 | Voice & Multi-language | 🔜 |
| 5 | Production Deployment | 🔜 |

---

## 👨‍💻 Author

**Sreehari R.**  
AI Chatbot + Investment Insights Platform  
Built with ❤️ using Angular, Node.js & OpenAI
