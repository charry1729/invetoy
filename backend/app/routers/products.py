from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.product import Product, ProductCreate, ProductUpdate
from app.models.product import Product as ProductModel
from app.models.business import Business as BusinessModel
from app.models.user import User as UserModel
from app.routers.auth import get_current_user

router = APIRouter(prefix="/products", tags=["products"])

def get_user_businesses(db: Session, user_id: str):
    """Get all businesses for a user."""
    return db.query(BusinessModel).filter(BusinessModel.user_id == user_id).all()

@router.post("/", response_model=Product)
def create_product(
    product: ProductCreate,
    business_id: str,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new product."""
    # Verify business belongs to user
    business = db.query(BusinessModel).filter(
        BusinessModel.id == business_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found")
    
    db_product = ProductModel(
        **product.dict(),
        business_id=business_id
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.get("/business/{business_id}", response_model=List[Product])
def read_products(
    business_id: str,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all products for a specific business."""
    # Verify business belongs to user
    business = db.query(BusinessModel).filter(
        BusinessModel.id == business_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if not business:
        raise HTTPException(status_code=404, detail="Business not found")
    
    products = db.query(ProductModel).filter(ProductModel.business_id == business_id).all()
    return products

@router.get("/{product_id}", response_model=Product)
def read_product(
    product_id: str,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific product by ID."""
    product = db.query(ProductModel).join(BusinessModel).filter(
        ProductModel.id == product_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@router.put("/{product_id}", response_model=Product)
def update_product(
    product_id: str,
    product_update: ProductUpdate,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a product."""
    product = db.query(ProductModel).join(BusinessModel).filter(
        ProductModel.id == product_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = product_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(product, field, value)
    
    db.commit()
    db.refresh(product)
    return product

@router.delete("/{product_id}")
def delete_product(
    product_id: str,
    current_user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a product."""
    product = db.query(ProductModel).join(BusinessModel).filter(
        ProductModel.id == product_id,
        BusinessModel.user_id == current_user.id
    ).first()
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}
