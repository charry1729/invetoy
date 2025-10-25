# 🧭 Clausa Business Suite – Full Setup Guide (Python + React Stack)

## 🚀 Overview

**Clausa Business Suite** is a **dual-product SaaS platform** combining:

* 🍽️ **QR Menu System** for restaurants
* 🏪 **Inventory Management System** for kirana stores

Both products share a **unified FastAPI backend** and **PostgreSQL database**, making it **scalable and cost-efficient** to maintain.

## ⚙️ Prerequisites

### System Requirements

* **Python**: 3.11 or higher
* **Node.js**: 20.x or higher (for React frontend)
* **PostgreSQL**: 12 or higher
* **Git**: For version control
* **Docker**: (Optional) For local database setup

## 🧩 Backend Setup (FastAPI + SQLAlchemy)

### 1. Create and Activate Virtual Environment

```bash
cd clausa-business-suite
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install fastapi uvicorn[standard] psycopg2-binary sqlalchemy alembic python-dotenv pydantic email-validator python-jose[cryptography] passlib[bcrypt] python-multipart
```

### 3. Set Up PostgreSQL

**Option A: Docker**

```bash
docker run --name clausa-db \
  -e POSTGRES_USER=clausa_user \
  -e POSTGRES_PASSWORD=clausa123 \
  -e POSTGRES_DB=clausa_business \
  -p 5432:5432 \
  -v clausa-db-data:/var/lib/postgresql/data \
  -d postgres:15
```

**Option B: Manual Setup**

```bash
sudo -u postgres psql
CREATE DATABASE clausa_business;
CREATE USER clausa_user WITH PASSWORD 'clausa123';
GRANT ALL PRIVILEGES ON DATABASE clausa_business TO clausa_user;
\q
```

### 4. Configure Environment Variables

Create a `.env` file in the backend root:

```env
DATABASE_URL=postgresql://clausa_user:clausa123@localhost:5432/clausa_business
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 5. Run Database Migration

```bash
cd backend
alembic revision --autogenerate -m "init schema"
alembic upgrade head
```

### 6. Start Backend Server

```bash
uvicorn app.main:app --reload
```

Backend runs at: **[http://localhost:8000](http://localhost:8000)**

## 💻 Frontend Setup (React + TypeScript)

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run Frontend

```bash
npm start
```

Frontend runs at: **[http://localhost:3000](http://localhost:3000)**

## 🧱 Combined Docker Setup (Optional)

Run all services with Docker:

```bash
docker-compose up --build
```

This will start:
- Backend API at http://localhost:8000
- Frontend at http://localhost:3000
- PostgreSQL at localhost:5432

## 🎯 Key Features

### 🍽️ QR Menu System

* Create restaurant menus and generate shareable QR codes
* QR code download as PNG
* Real-time updates for customers

### 🏪 Inventory & Product Management

* Manage product catalogs and pricing
* Stock tracking, low-stock alerts
* Multi-unit measurement (piece, kg, liter)

### 🧑‍💼 Multi-Business Support

* Separate dashboards for restaurants and kirana stores
* Multi-tenant user structure with subscriptions

## 🧠 Troubleshooting

### Database Connection

```bash
psql -U clausa_user -d clausa_business -h localhost
```

### Backend Crash

```bash
uvicorn app.main:app --reload --port 8000
```

### Frontend API Errors

Ensure `.env` in `frontend` contains:

```
REACT_APP_API_URL=http://localhost:8000
```

## 📚 Next Steps

1. 🖌 Customize UI in `frontend/src/`
2. 🧩 Add new API routes in `backend/app/routers`
3. ☁️ Deploy via **Docker + Render / Railway / AWS**
4. 🔒 Add authentication (JWT or OAuth2)

## 🏗️ Project Structure

```
clausa-business-suite/
├── backend/
│   ├── app/
│   │   ├── models/          # SQLAlchemy models
│   │   ├── routers/         # API endpoints
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── utils/           # Utility functions
│   │   ├── database.py      # Database configuration
│   │   └── main.py          # FastAPI app
│   ├── alembic/             # Database migrations
│   ├── requirements.txt     # Python dependencies
│   ├── Dockerfile
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── api/             # API client
│   │   ├── contexts/        # React contexts
│   │   └── App.tsx
│   ├── package.json
│   ├── Dockerfile
│   └── .env
├── docker-compose.yml
└── README.md
```

**✅ Clausa Business Suite — Python + React Edition**
A full-stack foundation for modern business SaaS apps.
# inventory
