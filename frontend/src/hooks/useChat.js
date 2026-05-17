/**
 * hooks/useChat.js - Custom React hook for chat logic.
 * Separates business logic from UI components.
 */

import { useState, useCallback } from "react";
import { chatAPI } from "../api/client";

export function useChat() {
  const [messages,  setMessages]  = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sentiment, setSentiment] = useState(null);
  const [overall,   setOverall]   = useState(null);
  const [error,     setError]     = useState(null);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return;

    // Optimistically add user message
    const userMsg = { role: "user", text, id: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const { data } = await chatAPI.sendMessage(text);
      const botMsg = {
        role: "bot",
        text: data.response,
        id:   Date.now() + 1,
      };
      setMessages((prev) => [...prev, botMsg]);
      setSentiment(data.sentiment);
      setOverall(data.overall_sentiment);
    } catch (err) {
      setError("Connection error. Please try again.");
      console.error("[Chat]", err);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clearChat = useCallback(async () => {
    try {
      await chatAPI.clearChat();
      setMessages([]);
      setSentiment(null);
      setOverall(null);
      setError(null);
    } catch (err) {
      console.error("[Chat] Clear error:", err);
    }
  }, []);

  return { messages, isLoading, sentiment, overall, error, sendMessage, clearChat };
}
