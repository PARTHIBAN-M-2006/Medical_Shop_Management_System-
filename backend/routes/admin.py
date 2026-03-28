from flask import Blueprint, jsonify
from database import get_db

admin_routes = Blueprint('admin', __name__)

@admin_routes.route('/admin/report', methods=['GET'])
def report():
    conn = get_db()
    cursor = conn.cursor()

    data = cursor.execute("SELECT * FROM sales").fetchall()

    result = [dict(row) for row in data]

    return jsonify(result)
