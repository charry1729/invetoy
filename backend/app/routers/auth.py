from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from app.database import get_db
from app.schemas.user import User, UserCreate, Token
from app.models.user import User as UserModel
from app.utils.auth import (
    authenticate_user, 
    create_access_token, 
    get_password_hash,
    verify_token,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

router = APIRouter(prefix="/auth", tags=["authentication"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/token")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    """Get the current authenticated user - BYPASSED FOR NOW."""
    # Bypass authentication for now - return a mock user
    mock_user = UserModel(
        id=1,
        email="demo@example.com",
        hashed_password="",
        full_name="Demo User",
        role="BUSINESS_OWNER",
        is_active=True
    )
    return mock_user

@router.post("/register", response_model=User)
def register_user(user: UserCreate, db: Session = Depends(get_db)):
    """Register a new user - BYPASSED FOR NOW."""
    # Bypass database registration for now - return a mock user
    mock_user = UserModel(
        id=1,
        email=user.email,
        hashed_password="",
        full_name=user.full_name,
        role=user.role,
        is_active=True
    )
    return mock_user

@router.post("/token", response_model=Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Login and get access token - BYPASSED FOR NOW."""
    # Bypass authentication for now - return a mock token
    return {"access_token": "mock_token_123", "token_type": "bearer"}

@router.get("/me", response_model=User)
def read_users_me(current_user: UserModel = Depends(get_current_user)):
    """Get current user information."""
    return current_user
