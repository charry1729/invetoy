from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.product import ProductCategory, ProductUnit

class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    cost_price: Optional[float] = None
    category: ProductCategory = ProductCategory.OTHER
    unit: ProductUnit = ProductUnit.PIECE
    stock_quantity: int = 0
    min_stock_level: int = 0
    image_url: Optional[str] = None

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    cost_price: Optional[float] = None
    category: Optional[ProductCategory] = None
    unit: Optional[ProductUnit] = None
    stock_quantity: Optional[int] = None
    min_stock_level: Optional[int] = None
    is_available: Optional[bool] = None
    image_url: Optional[str] = None

class ProductInDB(ProductBase):
    id: str
    is_available: bool
    created_at: datetime
    updated_at: datetime
    business_id: str

    class Config:
        from_attributes = True

class Product(ProductInDB):
    pass
