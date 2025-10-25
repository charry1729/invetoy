from fastapi import APIRouter
from app.schemas.qrmenu import QRMenu, QRMenuCreate, QRMenuUpdate, MenuSection, MenuSectionCreate, MenuItem, MenuItemCreate
from typing import List

router = APIRouter(prefix="/qr-menus", tags=["qr-menus"])

# Mock data for demonstration
mock_qr_menus = [
    {
        "id": "1",
        "name": "Demo Restaurant Menu",
        "description": "Our delicious food menu",
        "status": "ACTIVE",
        "business_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "2",
        "name": "Cafe Menu",
        "description": "Fresh coffee and pastries",
        "status": "ACTIVE", 
        "business_id": "2",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
]

mock_menu_sections = [
    {
        "id": "1",
        "name": "Appetizers",
        "description": "Start your meal right",
        "sort_order": 1,
        "qr_menu_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "2", 
        "name": "Main Courses",
        "description": "Hearty main dishes",
        "sort_order": 2,
        "qr_menu_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "3",
        "name": "Beverages",
        "description": "Refreshing drinks",
        "sort_order": 3,
        "qr_menu_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
]

mock_menu_items = [
    {
        "id": "1",
        "name": "Caesar Salad",
        "description": "Fresh romaine lettuce with caesar dressing",
        "price": 12.99,
        "image_url": None,
        "is_available": True,
        "sort_order": 1,
        "menu_section_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "2",
        "name": "Grilled Chicken",
        "description": "Tender grilled chicken breast with herbs",
        "price": 18.99,
        "image_url": None,
        "is_available": True,
        "sort_order": 1,
        "menu_section_id": "2",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "3",
        "name": "Fresh Orange Juice",
        "description": "Freshly squeezed orange juice",
        "price": 4.99,
        "image_url": None,
        "is_available": True,
        "sort_order": 1,
        "menu_section_id": "3",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
]

@router.get("/", response_model=List[QRMenu])
def get_qr_menus(business_id: str = None):
    """Get all QR menus - BYPASSED FOR NOW."""
    if business_id:
        return [menu for menu in mock_qr_menus if menu["business_id"] == business_id]
    return mock_qr_menus

@router.post("/", response_model=QRMenu)
def create_qr_menu(menu: QRMenuCreate, business_id: str = None):
    """Create a new QR menu - BYPASSED FOR NOW."""
    new_menu = {
        "id": str(len(mock_qr_menus) + 1),
        "name": menu.name,
        "description": menu.description,
        "status": "ACTIVE",
        "business_id": business_id or "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
    mock_qr_menus.append(new_menu)
    return new_menu

@router.get("/{menu_id}", response_model=QRMenu)
def get_qr_menu(menu_id: str):
    """Get a specific QR menu - BYPASSED FOR NOW."""
    for menu in mock_qr_menus:
        if menu["id"] == menu_id:
            return menu
    return {"error": "QR Menu not found"}

@router.put("/{menu_id}", response_model=QRMenu)
def update_qr_menu(menu_id: str, menu: QRMenuUpdate):
    """Update a QR menu - BYPASSED FOR NOW."""
    for i, m in enumerate(mock_qr_menus):
        if m["id"] == menu_id:
            updated_menu = {**m, **menu.dict(exclude_unset=True)}
            updated_menu["updated_at"] = "2025-10-25T05:50:00Z"
            mock_qr_menus[i] = updated_menu
            return updated_menu
    return {"error": "QR Menu not found"}

@router.delete("/{menu_id}")
def delete_qr_menu(menu_id: str):
    """Delete a QR menu - BYPASSED FOR NOW."""
    global mock_qr_menus
    mock_qr_menus = [m for m in mock_qr_menus if m["id"] != menu_id]
    return {"message": "QR Menu deleted successfully"}

# Menu Sections endpoints
@router.get("/{menu_id}/sections", response_model=List[MenuSection])
def get_menu_sections(menu_id: str):
    """Get menu sections for a QR menu - BYPASSED FOR NOW."""
    return [section for section in mock_menu_sections if section["qr_menu_id"] == menu_id]

@router.post("/{menu_id}/sections", response_model=MenuSection)
def create_menu_section(menu_id: str, section: MenuSectionCreate):
    """Create a menu section - BYPASSED FOR NOW."""
    new_section = {
        "id": str(len(mock_menu_sections) + 1),
        "name": section.name,
        "description": section.description,
        "sort_order": section.sort_order or len(mock_menu_sections) + 1,
        "qr_menu_id": menu_id,
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
    mock_menu_sections.append(new_section)
    return new_section

# Menu Items endpoints
@router.get("/sections/{section_id}/items", response_model=List[MenuItem])
def get_menu_items(section_id: str):
    """Get menu items for a section - BYPASSED FOR NOW."""
    return [item for item in mock_menu_items if item["menu_section_id"] == section_id]

@router.post("/sections/{section_id}/items", response_model=MenuItem)
def create_menu_item(section_id: str, item: MenuItemCreate):
    """Create a menu item - BYPASSED FOR NOW."""
    new_item = {
        "id": str(len(mock_menu_items) + 1),
        "name": item.name,
        "description": item.description,
        "price": item.price,
        "image_url": item.image_url,
        "is_available": True,
        "sort_order": item.sort_order or len(mock_menu_items) + 1,
        "menu_section_id": section_id,
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
    mock_menu_items.append(new_item)
    return new_item

@router.get("/public/{menu_id}")
def get_public_menu(menu_id: str):
    """Get public menu for customers - BYPASSED FOR NOW."""
    menu = next((m for m in mock_qr_menus if m["id"] == menu_id), None)
    if not menu:
        return {"error": "Menu not found"}
    
    sections = [s for s in mock_menu_sections if s["qr_menu_id"] == menu_id]
    for section in sections:
        section["items"] = [i for i in mock_menu_items if i["menu_section_id"] == section["id"]]
    
    return {
        "menu": menu,
        "sections": sections
    }
