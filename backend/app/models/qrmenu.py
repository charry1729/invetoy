from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Text, Enum, Integer, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base
import enum

class MenuStatus(enum.Enum):
    DRAFT = "DRAFT"
    ACTIVE = "ACTIVE"
    INACTIVE = "INACTIVE"

class QRMenu(Base):
    __tablename__ = "qr_menus"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    qr_code = Column(String, unique=True, index=True)
    qr_url = Column(String, unique=True, index=True)
    status = Column(Enum(MenuStatus), default=MenuStatus.DRAFT)
    is_public = Column(Boolean, default=True)
    theme_color = Column(String, default="#3B82F6")
    logo_url = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Foreign Keys
    business_id = Column(String, ForeignKey("businesses.id"))
    
    # Relationships
    business = relationship("Business", back_populates="qr_menus")
    menu_sections = relationship("MenuSection", back_populates="qr_menu")

class MenuSection(Base):
    __tablename__ = "menu_sections"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    sort_order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Foreign Keys
    qr_menu_id = Column(String, ForeignKey("qr_menus.id"))
    
    # Relationships
    qr_menu = relationship("QRMenu", back_populates="menu_sections")
    menu_items = relationship("MenuItem", back_populates="menu_section")

class MenuItem(Base):
    __tablename__ = "menu_items"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    price = Column(Float, nullable=False)
    image_url = Column(String)
    is_available = Column(Boolean, default=True)
    is_vegetarian = Column(Boolean, default=False)
    is_spicy = Column(Boolean, default=False)
    allergens = Column(Text)
    preparation_time = Column(Integer)  # in minutes
    sort_order = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Foreign Keys
    menu_section_id = Column(String, ForeignKey("menu_sections.id"))
    product_id = Column(String, ForeignKey("products.id"))
    
    # Relationships
    menu_section = relationship("MenuSection", back_populates="menu_items")
    product = relationship("Product")
