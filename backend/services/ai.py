"""
services/ai.py - AI service layer.
All Groq API communication lives here.
Swap this file to change the AI provider without touching routes.
"""

import requests
import json
from backend.config import Config


def call_ai(history: list) -> str:
    """
    Send conversation history to Groq and return AI response.

    Args:
        history: list of {"role": "user"|"model", "parts": [{"text": str}]}

    Returns:
        str: AI response text
    """
    if not Config.GROQ_API_KEY:
        print("ERROR: GROQ_API_KEY not set!")
        return "API key not configured. Please set GROQ_API_KEY in environment variables."

    # Convert internal history format → OpenAI-compatible messages
    messages = [{"role": "system", "content": Config.SYSTEM_PROMPT}]
    for msg in history:
        role = "user" if msg["role"] == "user" else "assistant"
        text = msg["parts"][0]["text"] if "parts" in msg else msg.get("content", "")
        messages.append({"role": role, "content": text})

    payload = {
        "model":       Config.GROQ_MODEL,
        "messages":    messages,
        "temperature": Config.AI_TEMPERATURE,
        "max_tokens":  Config.AI_MAX_TOKENS,
    }

    headers = {
        "Authorization": f"Bearer {Config.GROQ_API_KEY}",
        "Content-Type":  "application/json",
    }

    try:
        resp = requests.post(
            Config.GROQ_URL,
            json=payload,
            headers=headers,
            timeout=20
        )
        data = resp.json()
        print(f"[AI] Status: {resp.status_code}")

        if resp.status_code == 200:
            return data["choices"][0]["message"]["content"].strip()

        print(f"[AI] Error: {json.dumps(data)}")
        return _fallback_response(resp.status_code)

    except requests.exceptions.Timeout:
        print("[AI] Timeout")
        return "The response took too long. Please try again. 💙"
    except Exception as e:
        print(f"[AI] Exception: {e}")
        return "Something went wrong on my end. Please try again. 💙"


def _fallback_response(status_code: int) -> str:
    """Return a user-friendly error based on HTTP status."""
    if status_code == 429:
        return "I'm a little overwhelmed right now. Please try again in a moment. 💙"
    if status_code == 503:
        return "I'm temporarily unavailable. Please try again shortly. 💙"
    return "I'm having trouble connecting. Please try again. 💙"
