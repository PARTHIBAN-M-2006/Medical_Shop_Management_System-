from database import get_db

conn = get_db()
cursor = conn.cursor()

# Insert users
cursor.execute("INSERT INTO users (username, password, role) VALUES ('admin', '123', 'admin')")
cursor.execute("INSERT INTO users (username, password, role) VALUES ('worker', '123', 'worker')")

# Insert dummy sales data for reports
cursor.execute("INSERT INTO sales (product, quantity, price, date, time) VALUES ('Paracetamol', 10, 10, '2026-03-20', '10:00 AM')")
cursor.execute("INSERT INTO sales (product, quantity, price, date, time) VALUES ('Dolo 650', 5, 15, '2026-03-20', '11:00 AM')")
cursor.execute("INSERT INTO sales (product, quantity, price, date, time) VALUES ('Crocin', 20, 12, '2026-03-20', '12:30 PM')")
cursor.execute("INSERT INTO sales (product, quantity, price, date, time) VALUES ('Paracetamol', 50, 10, '2026-02-15', '09:00 AM')")
cursor.execute("INSERT INTO sales (product, quantity, price, date, time) VALUES ('Dolo 650', 30, 15, '2025-12-10', '02:00 PM')")

conn.commit()
conn.close()

print("Sample data (users & sales) inserted ✅")
