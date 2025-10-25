from sqlalchemy import Column, String, Boolean, Enum, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base
import enum

class BusinessType(enum.Enum):
    RESTAURANT = "RESTAURANT"
    KIRANA = "KIRANA"
    BOTH = "BOTH"

class SubscriptionTier(enum.Enum):
    FREE = "FREE"
    PRO = "PRO"
    BUSINESS = "BUSINESS"
    ENTERPRISE = "ENTERPRISE"

class Business(Base):
    __tablename__ = "businesses"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    type = Column(Enum(BusinessType), default=BusinessType.RESTAURANT)
    is_active = Column(Boolean, default=True)
    subscription_tier = Column(Enum(SubscriptionTier), default=SubscriptionTier.FREE)
    address = Column(Text)
    phone = Column(String)
    email = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Foreign Keys
    user_id = Column(String, ForeignKey("users.id"))
    
    # Relationships
    user = relationship("User", back_populates="businesses")
    products = relationship("Product", back_populates="business")
    orders = relationship("Order", back_populates="business")
    qr_menus = relationship("QRMenu", back_populates="business")
