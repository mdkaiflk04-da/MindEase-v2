"""
config.py - Centralized configuration for MindEase backend.
"""
import os

class Config:
    # Flask
    SECRET_KEY     = os.environ.get("SECRET_KEY", "mindease-secret-2024")
    DEBUG          = os.environ.get("FLASK_DEBUG", "false").lower() == "true"

    # Groq AI
    GROQ_API_KEY   = os.environ.get("GROQ_API_KEY", "")
    GROQ_MODEL     = os.environ.get("GROQ_MODEL", "llama-3.3-70b-versatile")
    GROQ_URL       = "https://api.groq.com/openai/v1/chat/completions"
    AI_TEMPERATURE = 0.85
    AI_MAX_TOKENS  = 350

    # Logging
    LOG_FILE       = os.environ.get("LOG_FILE", "database/chat_log.csv")
    MAX_HISTORY    = 40

    # CORS
    CORS_ORIGINS   = os.environ.get(
        "CORS_ORIGINS",
        "http://localhost:3000,http://localhost:5173"
    ).split(",")

    # System Prompt
    SYSTEM_PROMPT = """You are MindEase, a warm, empathetic AI mental health companion.
- Listen deeply and respond with genuine empathy and care
- Ask thoughtful follow-up questions to understand the person better
- Use gentle, human language — never clinical or robotic
- Keep responses concise (2-4 sentences) unless more depth is needed
- Use emojis sparingly and only when they feel natural
- Remember context from earlier in the conversation
If someone expresses crisis or suicidal thoughts:
- Respond with immediate warmth and care
- Share crisis resources: iCall India: 9152987821 | Vandrevala Foundation: 1860-2662-345
Never give medical diagnoses or pretend to be a licensed therapist."""
