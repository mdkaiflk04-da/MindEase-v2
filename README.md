# 🧠 MindEase — AI Mental Health Chatbot

Full-stack mental health chatbot with separated frontend and backend.

**Live:** https://mindease-w0l2.onrender.com  
**GitHub:** https://github.com/mdkaiflk04-da/MindEase

---

## Project Structure

```
mindease/
├── backend/                  # Flask REST API
│   ├── app.py                # App factory (create_app)
│   ├── wsgi.py               # Gunicorn entry point
│   ├── config.py             # All config & env vars
│   ├── requirements.txt
│   ├── routes/
│   │   ├── chat.py           # POST /api/chat/message, /clear, /history
│   │   └── dashboard.py      # GET  /api/dashboard/
│   └── services/
│       ├── ai.py             # Groq AI integration (swap to change AI)
│       ├── sentiment.py      # TextBlob sentiment analysis
│       └── logger.py         # CSV logging (swap to use a real DB)
│
├── frontend/                 # React + Tailwind UI
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js     # ALL API calls live here (centralized)
│   │   ├── hooks/
│   │   │   ├── useChat.js    # Chat logic hook
│   │   │   └── useDashboard.js
│   │   ├── components/
│   │   │   ├── Chat/         # ChatWindow, MessageBubble, InputBar, TypingIndicator
│   │   │   ├── Dashboard/    # Dashboard components
│   │   │   ├── Sidebar/      # Sidebar with quotes & mood buttons
│   │   │   └── UI/           # Shared UI (SentimentBadge, etc.)
│   │   └── pages/
│   │       ├── ChatPage.jsx
│   │       └── DashboardPage.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── database/
│   └── chat_log.csv          # Auto-created on first message
│
├── docs/
│   └── FRONTEND_SWAP.md      # How to replace the frontend
│
└── Procfile                  # For Render deployment
```

---

## Backend API Endpoints

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| GET    | /api/health           | Health check             |
| POST   | /api/chat/message     | Send message, get AI reply |
| POST   | /api/chat/clear       | Clear conversation       |
| GET    | /api/chat/history     | Get session history      |
| GET    | /api/dashboard/       | Full analytics data      |
| GET    | /api/dashboard/summary| Summary stats only       |

---

## Local Setup

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m textblob.download_corpora

# Set env vars
export GROQ_API_KEY=your_key_here

python app.py
# API runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# UI runs on http://localhost:3000
```

---

## How to Replace the Frontend

See `docs/FRONTEND_SWAP.md` for full instructions.

**Short version:**
1. Build your new frontend (v0, Lovable, Framer, custom React)
2. Point API calls to `/api/chat/message` and `/api/dashboard/`
3. Set `VITE_API_URL` to your backend URL
4. Deploy frontend separately (Vercel, Netlify, etc.)

---

## Environment Variables

| Variable      | Where        | Description              |
|---------------|--------------|--------------------------|
| GROQ_API_KEY  | Backend      | Groq AI API key          |
| SECRET_KEY    | Backend      | Flask session secret     |
| CORS_ORIGINS  | Backend      | Allowed frontend origins |
| VITE_API_URL  | Frontend     | Backend URL (production) |

---

## Author

**Md Kaif** — Data Analyst & Python Developer  
GitHub: [@mdkaiflk04-da](https://github.com/mdkaiflk04-da)
