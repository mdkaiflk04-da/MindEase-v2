# How to Replace the Frontend

The backend is completely independent of the frontend.
You can replace the entire UI without touching a single line of Python code.

---

## Option 1 — Replace with v0 / Lovable / Framer design

1. Design your UI in v0 (v0.dev), Lovable, or Framer
2. Export the React components
3. Drop them into `frontend/src/components/`
4. Keep `frontend/src/api/client.js` unchanged — it handles all backend calls
5. Update `ChatPage.jsx` and `DashboardPage.jsx` to use your new components

**The only contract you need to maintain:**
- Call `chatAPI.sendMessage(text)` to send a message
- The response will have `{ response, sentiment, overall_sentiment }`
- Call `dashboardAPI.getAnalytics()` for dashboard data

---

## Option 2 — Use a completely different framework (Vue, Svelte, etc.)

1. Create your new frontend in any framework
2. Make API calls to the same endpoints:
   - `POST /api/chat/message` with `{ "message": "..." }`
   - `GET  /api/dashboard/`
3. Deploy your frontend to Vercel or Netlify
4. Set the backend URL as an environment variable

---

## Option 3 — Deploy frontend and backend separately

**Frontend → Vercel/Netlify:**
```bash
cd frontend
# Set backend URL
echo "VITE_API_URL=https://your-backend.onrender.com" > .env
npm run build
# Deploy the dist/ folder to Vercel
```

**Backend → Render:**
- Already deployed at https://mindease-w0l2.onrender.com
- Set `CORS_ORIGINS=https://your-frontend.vercel.app` in Render env vars

---

## API Contract (what your frontend needs to know)

### Send a message
```
POST /api/chat/message
Body: { "message": "I'm feeling stressed" }

Response: {
  "response": "I hear you...",
  "sentiment": "negative",
  "overall_sentiment": "negative"
}
```

### Get analytics
```
GET /api/dashboard/

Response: {
  "total": 42,
  "sentiment_data": { "positive": 10, "negative": 20, "neutral": 10, "crisis": 2 },
  "timeline_labels": ["2026-04-29", "2026-04-30"],
  "timeline_data": { "positive": [5, 5], ... },
  "recent": [ { "message": "...", "sentiment": "...", "timestamp": "..." } ],
  "most_common": "negative"
}
```

### Clear conversation
```
POST /api/chat/clear
Response: { "status": "ok" }
```
