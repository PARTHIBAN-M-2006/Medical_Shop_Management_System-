from flask import Blueprint, jsonify, request
from database import get_db
from datetime import datetime

worker_routes = Blueprint('worker', __name__)

# ✅ GET SALES (ADD THIS 🔥)
# In worker.py
@worker_routes.route('/worker/sales', methods=['GET'])
def get_sales():
    conn = get_db()
    cursor = conn.cursor()
    
    # It is safer to be explicit with column names
    sales = cursor.execute("SELECT product, quantity, price, date, time FROM sales").fetchall()
    
    # This converts the SQLite Row objects into clean JSON-serializable dictionaries
    result = [dict(s) for s in sales]
    conn.close() # Always close your connection!
    return jsonify(result)
# ✅ ADD SALE
@worker_routes.route('/worker/add-sale', methods=['POST'])
def add_sale():
    data = request.json

    print("DATA RECEIVED:", data)  # 🔥 DEBUG

    product = data['product']
    quantity = int(data['quantity'])
    price = int(data['price'])

    now = datetime.now()
    date = now.strftime("%Y-%m-%d")
    time = now.strftime("%I:%M %p")

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO sales (product, quantity, price, date, time)
        VALUES (?, ?, ?, ?, ?)
    """, (product, quantity, price, date, time))

    conn.commit()
    conn.close()

    return jsonify({"status": "success"})

# ✅ ADD BILL (Multiple items)
@worker_routes.route('/worker/add-bill', methods=['POST'])
def add_bill():
    data = request.json
    items = data.get('items', [])
    
    if not items:
        return jsonify({"status": "error", "message": "No items provided"}), 400

    now = datetime.now()
    date = now.strftime("%Y-%m-%d")
    time = now.strftime("%I:%M %p")

    conn = get_db()
    cursor = conn.cursor()

    for item in items:
        product = item['product']
        quantity = int(item['quantity'])
        price = int(item['price'])

        cursor.execute("""
            INSERT INTO sales (product, quantity, price, date, time)
            VALUES (?, ?, ?, ?, ?)
        """, (product, quantity, price, date, time))

    conn.commit()
    conn.close()

    return jsonify({"status": "success"})
