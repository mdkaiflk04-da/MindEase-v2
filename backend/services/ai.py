import requests
import json
from config import Config

def call_ai(history: list) -> str:
    if not Config.GROQ_API_KEY:
        return "API key not configured."

    messages = [{"role": "system", "content": Config.SYSTEM_PROMPT}]
    for msg in history:
        role = "user" if msg["role"] == "user" else "assistant"
        text = msg["parts"][0]["text"] if "parts" in msg else msg.get("content", "")
        messages.append({"role": role, "content": text})

    payload = {
        "model": Config.GROQ_MODEL,
        "messages": messages,
        "temperature": Config.AI_TEMPERATURE,
        "max_tokens": Config.AI_MAX_TOKENS,
    }
    headers = {
        "Authorization": f"Bearer {Config.GROQ_API_KEY}",
        "Content-Type": "application/json",
    }

    try:
        resp = requests.post(Config.GROQ_URL, json=payload, headers=headers, timeout=20)
        data = resp.json()
        print(f"[AI] Status: {resp.status_code}")
        if resp.status_code == 200:
            return data["choices"][0]["message"]["content"].strip()
        print(f"[AI] Error: {json.dumps(data)}")
        if resp.status_code == 429:
            return "I'm a little overwhelmed right now. Please try again in a moment. 💙"
        return "I'm having trouble connecting. Please try again. 💙"
    except requests.exceptions.Timeout:
        return "The response took too long. Please try again. 💙"
    except Exception as e:
        print(f"[AI] Exception: {e}")
        return "Something went wrong. Please try again. 💙"
