#!/bin/bash

echo "🚀 Setting up Clausa Business Suite..."

# Check if Python 3.11+ is installed
python3 --version | grep -E "Python 3\.(1[1-9]|[2-9][0-9])" > /dev/null
if [ $? -ne 0 ]; then
    echo "❌ Python 3.11+ is required. Please install it first."
    exit 1
fi

# Check if Node.js 20+ is installed
node --version | grep -E "v(2[0-9]|[3-9][0-9])" > /dev/null
if [ $? -ne 0 ]; then
    echo "❌ Node.js 20+ is required. Please install it first."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is required. Please install it first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup backend
echo "🔧 Setting up backend..."
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup database
echo "🗄️ Setting up database..."
createdb clausa_business 2>/dev/null || echo "Database might already exist"

# Run migrations
alembic revision --autogenerate -m "init schema"
alembic upgrade head

echo "✅ Backend setup complete"

# Setup frontend
echo "🔧 Setting up frontend..."
cd ../frontend

# Install dependencies
npm install

echo "✅ Frontend setup complete"

echo ""
echo "🎉 Setup complete! To start the application:"
echo ""
echo "Backend:"
echo "  cd backend && source venv/bin/activate && uvicorn app.main:app --reload"
echo ""
echo "Frontend:"
echo "  cd frontend && npm start"
echo ""
echo "Or use Docker:"
echo "  docker-compose up --build"
echo ""
echo "🌐 Backend: http://localhost:8000"
echo "🌐 Frontend: http://localhost:3000"
