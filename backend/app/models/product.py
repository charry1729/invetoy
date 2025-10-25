from sqlalchemy import Column, String, Float, Integer, Boolean, DateTime, ForeignKey, Text, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base
import enum

class ProductCategory(enum.Enum):
    FOOD = "FOOD"
    BEVERAGE = "BEVERAGE"
    GROCERY = "GROCERY"
    HOUSEHOLD = "HOUSEHOLD"
    OTHER = "OTHER"

class ProductUnit(enum.Enum):
    PIECE = "PIECE"
    KG = "KG"
    LITER = "LITER"
    GRAM = "GRAM"
    ML = "ML"
    PACKET = "PACKET"
    BOX = "BOX"

class Product(Base):
    __tablename__ = "products"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    price = Column(Float, nullable=False)
    cost_price = Column(Float)
    category = Column(Enum(ProductCategory), default=ProductCategory.OTHER)
    unit = Column(Enum(ProductUnit), default=ProductUnit.PIECE)
    stock_quantity = Column(Integer, default=0)
    min_stock_level = Column(Integer, default=0)
    is_available = Column(Boolean, default=True)
    image_url = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Foreign Keys
    business_id = Column(String, ForeignKey("businesses.id"))
    
    # Relationships
    business = relationship("Business", back_populates="products")
    order_items = relationship("OrderItem", back_populates="product")
