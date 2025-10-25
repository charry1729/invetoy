from fastapi import APIRouter
from app.schemas.user import User, UserCreate, Token

router = APIRouter(prefix="/auth", tags=["authentication"])

@router.post("/register", response_model=User)
def register_user(user: UserCreate):
    """Register a new user - BYPASSED FOR NOW."""
    # Return a mock user without database
    return User(
        id="1",
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        is_active=True,
        created_at="2025-10-25T05:50:00Z",
        updated_at="2025-10-25T05:50:00Z"
    )

@router.post("/token", response_model=Token)
def login_for_access_token():
    """Login and get access token - BYPASSED FOR NOW."""
    # Return a mock token without database
    return {"access_token": "mock_token_123", "token_type": "bearer"}

@router.get("/me", response_model=User)
def read_users_me():
    """Get current user information - BYPASSED FOR NOW."""
    # Return a mock user without database
    return User(
        id="1",
        email="demo@example.com",
        full_name="Demo User",
        role="BUSINESS_OWNER",
        is_active=True,
        created_at="2025-10-25T05:50:00Z",
        updated_at="2025-10-25T05:50:00Z"
    )
