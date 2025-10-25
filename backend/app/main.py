from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app import models
from app.routers import auth_simple as auth, businesses_simple as businesses, products_simple as products, images, qr_menus_simple as qr_menus

# Create database tables - BYPASSED FOR NOW
# Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Clausa Business Suite API",
    description="A dual-product SaaS platform for QR Menu System and Inventory Management",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(businesses.router)
app.include_router(products.router)
app.include_router(images.router)
app.include_router(qr_menus.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Clausa Business Suite API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
