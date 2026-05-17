from flask import Blueprint, jsonify
from services.logger import get_analytics

dashboard_bp = Blueprint("dashboard", __name__, url_prefix="/api/dashboard")

@dashboard_bp.route("/", methods=["GET"])
def analytics():
    return jsonify(get_analytics())

@dashboard_bp.route("/summary", methods=["GET"])
def summary():
    data = get_analytics()
    return jsonify({
        "total": data["total"],
        "most_common": data["most_common"],
        "sentiment": data["sentiment_data"],
    })
