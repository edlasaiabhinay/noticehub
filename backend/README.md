# Digital Circular & Notice Management Platform - Backend

This is the Django backend for the Digital Circular platform. It provides a REST API for authentication, circular management, targeting, and analytics.

## Prerequisites

- Python 3.8+
- PostgreSQL (or SQLite for local dev)

## Setup Instructions

### 1. Create Virtual Environment
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate
```

### 2. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 3. Environment Variables
Create a `.env` file in the `backend/` directory (copy `.env.example`).
```
DEBUG=True
SECRET_KEY=your-secret-key
# Database config (defaults to SQLite if not provided or if connection fails fallback logic is used)
# For this project setup, ensure you update settings.py if you want to strictly enforce Postgres
```

### 4. Database Setup
```bash
python manage.py makemigrations users circulars
python manage.py migrate
```

### 5. Create Superuser (Admin)
```bash
python manage.py createsuperuser
```

### 6. Seed Sample Data (Optional)
Generates 10 students and 20 circulars.
```bash
python manage.py seed_data
```

### 7. Run Server
```bash
python manage.py runserver
```

## API Endpoints

### Authentication
- `POST /api/register/` - Register new user
- `POST /api/login/` - Login (Returns JWT Access/Refresh tokens)
- `POST /api/token/refresh/` - Refresh Access Token
- `GET /api/profile/` - Get current user profile

### Circulars
- `GET /api/circulars/` - List circulars (filtered by user role/dept)
- `POST /api/circulars/` - Create circular (Admin only)
- `GET /api/circulars/{id}/` - Retrieve circular details
- `POST /api/circulars/{id}/mark_read/` - Mark circular as read
- `GET /api/circulars/{id}/analytics/` - View read stats (Admin only)
