/**
 * api/client.js - Centralized API client.
 * All backend calls go through here.
 * Change BASE_URL to point to your deployed backend.
 *
 * HOW TO REPLACE BACKEND:
 * Just update BASE_URL and the endpoint paths below.
 */

import axios from "axios";

// ── CONFIG ─────────────────────────────────────
// In development: Vite proxy forwards /api → http://localhost:5000
// In production:  Set VITE_API_URL env variable to your backend URL
const BASE_URL = import.meta.env.VITE_API_URL || "https://mindease-v2.onrender.com";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,         // needed for Flask sessions
  headers: { "Content-Type": "application/json" },
});

// ── CHAT ENDPOINTS ──────────────────────────────
export const chatAPI = {
  /** Send a message and get AI response */
  sendMessage: (message) =>
    api.post("/api/chat/message", { message }),

  /** Clear the conversation session */
  clearChat: () =>
    api.post("/api/chat/clear"),

  /** Get session history */
  getHistory: () =>
    api.get("/api/chat/history"),
};

// ── DASHBOARD ENDPOINTS ─────────────────────────
export const dashboardAPI = {
  /** Get full analytics data */
  getAnalytics: () =>
    api.get("/api/dashboard/"),

  /** Get summary stats only */
  getSummary: () =>
    api.get("/api/dashboard/summary"),
};

// ── HEALTH ──────────────────────────────────────
export const healthAPI = {
  check: () => api.get("/api/health"),
};

export default api;
