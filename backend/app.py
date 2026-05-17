"""
app.py - Flask application factory.
Creates and configures the Flask app with CORS, routes, and session.
"""

from flask import Flask
from flask_cors import CORS
from backend.config          import Config
from backend.routes.chat      import chat_bp
from backend.routes.dashboard import dashboard_bp
from backend.services.logger  import init_log


def create_app():
    app = Flask(__name__)
    app.secret_key = Config.SECRET_KEY

    # ── CORS ──────────────────────────────────
    # Allows your React frontend to call this API
    CORS(app, origins=Config.CORS_ORIGINS, supports_credentials=True)

    # ── Register Blueprints (route groups) ────
    app.register_blueprint(chat_bp)
    app.register_blueprint(dashboard_bp)

    # ── Health check ──────────────────────────
    @app.route("/api/health")
    def health():
        return {"status": "ok", "service": "MindEase API"}

    # ── Init database/log ─────────────────────
    init_log()

    return app


# Entry point for local dev
if __name__ == "__main__":
    app = create_app()
    app.run(debug=Config.DEBUG, port=5000)
