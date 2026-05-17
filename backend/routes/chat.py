"""
routes/chat.py - Chat API endpoints.
"""
from flask import Blueprint, request, jsonify, session
from backend.services.ai        import call_ai
from backend.services.sentiment import analyze_message, analyze_conversation
from backend.services.logger    import log_message
from backend.config             import Config

chat_bp = Blueprint("chat", __name__, url_prefix="/api/chat")

def get_history():
    return session.get("history", [])

def save_history(history):
    session["history"] = history[-Config.MAX_HISTORY:]

@chat_bp.route("/message", methods=["POST"])
def message():
    """POST /api/chat/message — Send a message, get AI response."""
    data = request.get_json()
    if not data or not data.get("message", "").strip():
        return jsonify({"error": "Empty message"}), 400

    user_message = data["message"].strip()
    history      = get_history()

    history.append({"role": "user",  "parts": [{"text": user_message}]})
    bot_response = call_ai(history)
    history.append({"role": "model", "parts": [{"text": bot_response}]})
    save_history(history)

    msg_sentiment     = analyze_message(user_message)
    overall_sentiment = analyze_conversation(history)
    log_message(user_message, msg_sentiment)

    return jsonify({
        "response":          bot_response,
        "sentiment":         msg_sentiment,
        "overall_sentiment": overall_sentiment,
    })

@chat_bp.route("/clear", methods=["POST"])
def clear():
    """POST /api/chat/clear — Reset conversation."""
    session["history"] = []
    return jsonify({"status": "ok"})

@chat_bp.route("/history", methods=["GET"])
def history():
    """GET /api/chat/history — Get session history."""
    h = get_history()
    msgs = [{"role": m["role"], "text": m["parts"][0]["text"]} for m in h]
    return jsonify({"history": msgs, "count": len(msgs)})
