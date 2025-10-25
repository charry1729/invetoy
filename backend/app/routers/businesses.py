from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.business import Business, BusinessCreate, BusinessUpdate
from app.models.business import Business as BusinessModel
from app.models.user import User as UserModel
from app.routers.auth import get_current_user

router = APIRouter(prefix="/businesses", tags=["businesses"])

@router.post("/", response_model=Business)
def create_business(
    business: BusinessCreate,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new business."""
    db_business = BusinessModel(
        **business.dict(),
        user_id=current_user.id
    )
    db.add(db_business)
    db.commit()
    db.refresh(db_business)
    return db_business

@router.get("/", response_model=List[Business])
def read_businesses(
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all businesses for the current user."""
    businesses = db.query(BusinessModel).filter(BusinessModel.user_id == current_user.id).all()
    return businesses

@router.get("/{business_id}", response_model=Business)
def read_business(
    business_id: str,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific business by ID."""
    business = db.query(BusinessModel).filter(
        BusinessModel.id == business_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if business is None:
        raise HTTPException(status_code=404, detail="Business not found")
    return business

@router.put("/{business_id}", response_model=Business)
def update_business(
    business_id: str,
    business_update: BusinessUpdate,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a business."""
    business = db.query(BusinessModel).filter(
        BusinessModel.id == business_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if business is None:
        raise HTTPException(status_code=404, detail="Business not found")
    
    update_data = business_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(business, field, value)
    
    db.commit()
    db.refresh(business)
    return business

@router.delete("/{business_id}")
def delete_business(
    business_id: str,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a business."""
    business = db.query(BusinessModel).filter(
        BusinessModel.id == business_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if business is None:
        raise HTTPException(status_code=404, detail="Business not found")
    
    db.delete(business)
    db.commit()
    return {"message": "Business deleted successfully"}
