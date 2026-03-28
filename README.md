<<<<<<< HEAD
# Medical-Shop-Management-System-
=======
# Medical Shop Management System 🏥

A complete, full-stack Medical Shop application with role-based access for Admins and Workers, built with Python (Flask) and a modern Glassmorphic HTML/JS/CSS frontend.

## Features ✨
- **Beautiful UI:** A stunning, premium aesthetic using modern CSS variables, glassmorphism, hover interactions, and seamless gradients.
- **Worker Dashboard:** Add new sales dynamically. Prices auto-calculate based on predefined product rates. View today's sales history inline.
- **Admin Dashboard:** Instant overview of Daily, Monthly, and Yearly Sales Reports with total revenue.
- **Role-Based Authentication:** Direct separation between workers operating the point-of-sale and admins monitoring the business.
- **SQLite Backend:** Ultra-lightweight self-contained database with Python Flask.

## How to Run 🚀

### 1. Database Setup
Ensure that the tables exist and are seeded. Within the `backend` folder, run:
```bash
cd backend
python init_db.py
python seed.py
```

### 2. Start the Backend Server
Start the Flask application which runs on port 5000:
```bash
cd backend
python app.py
```

### 3. Open the Frontend
Open `frontend/index.html` in any modern web browser. 

- Use **worker** and **123** to start logging sales.
- Use **admin** and **123** to view your business analytics!

## Technology Stack 💻
- **Frontend**: HTML5, Vanilla JavaScript, Custom CSS (Google Inter Font)
- **Backend**: Python, Flask, Flask-CORS
- **Database**: SQLite3
>>>>>>> f96a3f5 (Initial commit)
