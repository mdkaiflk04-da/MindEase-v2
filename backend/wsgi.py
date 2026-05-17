"""
wsgi.py - WSGI entry point for production (Gunicorn).
Run with: gunicorn wsgi:app
"""
from backend.app import create_app
app = create_app()
