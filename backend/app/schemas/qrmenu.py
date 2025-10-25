from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    is_available: bool = True
    sort_order: int = 0

class MenuItemCreate(MenuItemBase):
    pass

class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None
    is_available: Optional[bool] = None
    sort_order: Optional[int] = None

class MenuItemInDB(MenuItemBase):
    id: str
    menu_section_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class MenuItem(MenuItemInDB):
    pass

class MenuSectionBase(BaseModel):
    name: str
    description: Optional[str] = None
    sort_order: int = 0

class MenuSectionCreate(MenuSectionBase):
    pass

class MenuSectionUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    sort_order: Optional[int] = None

class MenuSectionInDB(MenuSectionBase):
    id: str
    qr_menu_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class MenuSection(MenuSectionInDB):
    items: List[MenuItem] = []

class QRMenuBase(BaseModel):
    name: str
    description: Optional[str] = None

class QRMenuCreate(QRMenuBase):
    pass

class QRMenuUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None

class QRMenuInDB(QRMenuBase):
    id: str
    status: str
    business_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class QRMenu(QRMenuInDB):
    sections: List[MenuSection] = []

class PublicMenuResponse(BaseModel):
    menu: QRMenu
    sections: List[MenuSection]
