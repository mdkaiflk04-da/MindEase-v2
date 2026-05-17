"""
wsgi.py - WSGI entry point for production (Gunicorn).
Run with: gunicorn wsgi:app
"""
import sys
import os

# Add the backend directory to path so imports work
sys.path.insert(0, os.path.dirname(__file__))

from app import create_app
app = create_app()
