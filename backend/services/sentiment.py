"""
services/sentiment.py - Sentiment analysis service.
Uses TextBlob for polarity detection + keyword-based crisis detection.
"""

from textblob import TextBlob

CRISIS_KEYWORDS = [
    "suicide", "suicidal", "kill myself", "end my life", "want to die",
    "die", "hopeless", "no reason to live", "can't go on", "self harm",
    "hurt myself", "not worth living", "end it all"
]


def analyze_message(text: str) -> str:
    """Analyze sentiment of a single message."""
    lower = text.lower()
    if any(kw in lower for kw in CRISIS_KEYWORDS):
        return "crisis"
    polarity = TextBlob(text).sentiment.polarity
    if polarity > 0.1:
        return "positive"
    if polarity < -0.1:
        return "negative"
    return "neutral"


def analyze_conversation(history: list) -> str:
    """
    Analyze overall sentiment across full conversation.
    history: list of {"role": "user"|"model", "parts": [{"text": str}]}
    """
    user_msgs = []
    for m in history:
        if m.get("role") == "user":
            for part in m.get("parts", []):
                if "text" in part:
                    user_msgs.append(part["text"])

    if not user_msgs:
        return "neutral"

    combined = " ".join(user_msgs).lower()

    if any(kw in combined for kw in CRISIS_KEYWORDS):
        return "crisis"

    polarity = TextBlob(combined).sentiment.polarity
    if polarity > 0.1:
        return "positive"
    if polarity < -0.1:
        return "negative"
    return "neutral"
