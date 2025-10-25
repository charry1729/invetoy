from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from app.models.business import BusinessType, SubscriptionTier

class BusinessBase(BaseModel):
    name: str
    description: Optional[str] = None
    type: BusinessType = BusinessType.RESTAURANT
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None

class BusinessCreate(BusinessBase):
    pass

class BusinessUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    type: Optional[BusinessType] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    is_active: Optional[bool] = None
    subscription_tier: Optional[SubscriptionTier] = None

class BusinessInDB(BusinessBase):
    id: str
    is_active: bool
    subscription_tier: SubscriptionTier
    created_at: datetime
    updated_at: datetime
    user_id: str

    class Config:
        from_attributes = True

class Business(BusinessInDB):
    pass

class BusinessWithUser(Business):
    user: Optional[dict] = None
