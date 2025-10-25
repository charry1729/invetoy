from fastapi import APIRouter
from app.schemas.business import Business, BusinessCreate, BusinessUpdate
from typing import List

router = APIRouter(prefix="/businesses", tags=["businesses"])

# Mock data for demonstration
mock_businesses = [
    {
        "id": "1",
        "name": "Demo Restaurant",
        "description": "A beautiful restaurant with great food",
        "type": "RESTAURANT",
        "subscription_tier": "PRO",
        "is_active": True,
        "user_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "2", 
        "name": "Demo Kirana",
        "description": "A local kirana store",
        "type": "KIRANA",
        "subscription_tier": "FREE",
        "is_active": True,
        "user_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
]

@router.get("/", response_model=List[Business])
def get_businesses():
    """Get all businesses - BYPASSED FOR NOW."""
    return mock_businesses

@router.post("/", response_model=Business)
def create_business(business: BusinessCreate):
    """Create a new business - BYPASSED FOR NOW."""
    new_business = {
        "id": str(len(mock_businesses) + 1),
        "name": business.name,
        "description": business.description,
        "type": business.type,
        "subscription_tier": "FREE",
        "is_active": True,
        "user_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
    mock_businesses.append(new_business)
    return new_business

@router.get("/{business_id}", response_model=Business)
def get_business(business_id: str):
    """Get a specific business - BYPASSED FOR NOW."""
    for business in mock_businesses:
        if business["id"] == business_id:
            return business
    return {"error": "Business not found"}

@router.put("/{business_id}", response_model=Business)
def update_business(business_id: str, business: BusinessUpdate):
    """Update a business - BYPASSED FOR NOW."""
    for i, b in enumerate(mock_businesses):
        if b["id"] == business_id:
            updated_business = {**b, **business.dict(exclude_unset=True)}
            updated_business["updated_at"] = "2025-10-25T05:50:00Z"
            mock_businesses[i] = updated_business
            return updated_business
    return {"error": "Business not found"}

@router.delete("/{business_id}")
def delete_business(business_id: str):
    """Delete a business - BYPASSED FOR NOW."""
    global mock_businesses
    mock_businesses = [b for b in mock_businesses if b["id"] != business_id]
    return {"message": "Business deleted successfully"}
