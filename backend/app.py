"""
app.py - Flask application factory.
"""
from flask import Flask
from flask_cors import CORS
from config import Config
from routes.chat import chat_bp
from routes.dashboard import dashboard_bp
from services.logger import init_log

def create_app():
    app = Flask(__name__)
    app.secret_key = Config.SECRET_KEY

    CORS(app, origins=Config.CORS_ORIGINS, supports_credentials=True)

    app.register_blueprint(chat_bp)
    app.register_blueprint(dashboard_bp)

    @app.route("/api/health")
    def health():
        return {"status": "ok", "service": "MindEase API v2"}

    init_log()
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=Config.DEBUG, port=5000)
