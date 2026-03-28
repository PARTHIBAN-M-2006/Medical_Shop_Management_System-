from flask import Blueprint, request, jsonify
from database import get_db

auth_routes = Blueprint('auth', __name__)

@auth_routes.route('/login', methods=['POST'])
def login():
    data = request.json
    username = data['username']
    password = data['password']

    conn = get_db()
    cursor = conn.cursor()

    user = cursor.execute(
        "SELECT * FROM users WHERE username=? AND password=?",
        (username, password)
    ).fetchone()

    if user:
        return jsonify({"status": "success", "role": user["role"]})
    else:
        return jsonify({"status": "fail"})
