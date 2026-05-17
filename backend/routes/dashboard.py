"""
routes/dashboard.py - Analytics dashboard API endpoints.
"""
from flask import Blueprint, jsonify
from backend.services.logger import get_analytics

dashboard_bp = Blueprint("dashboard", __name__, url_prefix="/api/dashboard")

@dashboard_bp.route("/", methods=["GET"])
def analytics():
    """GET /api/dashboard/ — Return full analytics data as JSON."""
    data = get_analytics()
    return jsonify(data)

@dashboard_bp.route("/summary", methods=["GET"])
def summary():
    """GET /api/dashboard/summary — Return just the summary stats."""
    data = get_analytics()
    return jsonify({
        "total":       data["total"],
        "most_common": data["most_common"],
        "sentiment":   data["sentiment_data"],
    })
