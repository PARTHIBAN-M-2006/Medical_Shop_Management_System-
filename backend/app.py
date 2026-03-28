from flask import Flask
from flask_cors import CORS
import webbrowser
import os
import threading

app = Flask(__name__)
CORS(app)

# Import routes
from routes.auth import auth_routes
from routes.worker import worker_routes
from routes.admin import admin_routes

app.register_blueprint(auth_routes)
app.register_blueprint(worker_routes)
app.register_blueprint(admin_routes)

@app.route('/')
def home():
    return "Backend Running ✅"

def open_browser():
    # Build absolute path to frontend/index.html
    frontend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend', 'index.html'))
    webbrowser.open(f'file://{frontend_path}')

if __name__ == "__main__":
    # In debug=True, Werkzeug duplicates the process. This prevents it from popping open twice.
    if not os.environ.get("WERKZEUG_RUN_MAIN"):
        threading.Timer(1.25, open_browser).start()
    app.run(debug=True)

