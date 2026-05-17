"""
services/logger.py - Data logging service.
Handles all CSV read/write operations.
Swap this file to use a real database (PostgreSQL, SQLite) later.
"""

import csv
import os
import datetime
from collections import Counter
from backend.config import Config


def init_log():
    """Create the CSV log file with headers if it doesn't exist."""
    try:
        os.makedirs(os.path.dirname(Config.LOG_FILE), exist_ok=True)
        if not os.path.exists(Config.LOG_FILE):
            with open(Config.LOG_FILE, "w", newline="", encoding="utf-8") as f:
                csv.writer(f).writerow(["message", "sentiment", "timestamp"])
    except Exception as e:
        print(f"[Logger] Init error: {e}")


def log_message(message: str, sentiment: str):
    """Append a chat message with sentiment and timestamp to the log."""
    try:
        with open(Config.LOG_FILE, "a", newline="", encoding="utf-8") as f:
            csv.writer(f).writerow([
                message,
                sentiment,
                datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            ])
    except Exception as e:
        print(f"[Logger] Write error: {e}")


def read_all() -> list:
    """Return all logged messages as a list of dicts."""
    try:
        if not os.path.exists(Config.LOG_FILE):
            return []
        with open(Config.LOG_FILE, "r", encoding="utf-8") as f:
            return [r for r in csv.DictReader(f) if r.get("sentiment")]
    except Exception as e:
        print(f"[Logger] Read error: {e}")
        return []


def get_analytics() -> dict:
    """Compute sentiment analytics for the dashboard."""
    rows = read_all()
    total  = len(rows)
    counts = Counter(r["sentiment"] for r in rows)

    sentiment_data = {k: counts.get(k, 0)
                      for k in ["positive", "negative", "neutral", "crisis"]}

    # Group by date for time-series chart
    daily = {}
    for r in rows:
        try:
            date = r["timestamp"][:10]
            daily.setdefault(date, {k: 0 for k in sentiment_data})
            daily[date][r["sentiment"]] = daily[date].get(r["sentiment"], 0) + 1
        except Exception:
            pass

    labels = sorted(daily.keys())
    timeline = {k: [daily[d].get(k, 0) for d in labels]
                for k in sentiment_data}

    most_common = max(sentiment_data, key=sentiment_data.get) if total else "—"

    return {
        "total":          total,
        "sentiment_data": sentiment_data,
        "timeline_labels": labels,
        "timeline_data":  timeline,
        "most_common":    most_common,
        "recent":         rows[-10:][::-1],
    }
