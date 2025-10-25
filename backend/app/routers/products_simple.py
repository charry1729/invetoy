from fastapi import APIRouter
from app.schemas.product import Product, ProductCreate, ProductUpdate
from typing import List

router = APIRouter(prefix="/products", tags=["products"])

# Mock data for demonstration
mock_products = [
    {
        "id": "1",
        "name": "Demo Product 1",
        "description": "A great product for your business",
        "price": 29.99,
        "cost_price": 15.00,
        "category": "OTHER",
        "unit": "PIECE",
        "stock_quantity": 100,
        "min_stock_level": 10,
        "is_available": True,
        "business_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    },
    {
        "id": "2",
        "name": "Demo Product 2", 
        "description": "Another amazing product",
        "price": 49.99,
        "cost_price": 25.00,
        "category": "OTHER",
        "unit": "PIECE",
        "stock_quantity": 50,
        "min_stock_level": 5,
        "is_available": True,
        "business_id": "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
]

@router.get("/", response_model=List[Product])
def get_products(business_id: str = None):
    """Get all products - BYPASSED FOR NOW."""
    if business_id:
        return [p for p in mock_products if p["business_id"] == business_id]
    return mock_products

@router.post("/", response_model=Product)
def create_product(product: ProductCreate, business_id: str = None):
    """Create a new product - BYPASSED FOR NOW."""
    new_product = {
        "id": str(len(mock_products) + 1),
        "name": product.name,
        "description": product.description,
        "price": product.price,
        "cost_price": product.cost_price,
        "category": product.category,
        "unit": product.unit,
        "stock_quantity": product.stock_quantity,
        "min_stock_level": product.min_stock_level,
        "is_available": True,
        "business_id": business_id or "1",
        "created_at": "2025-10-25T05:50:00Z",
        "updated_at": "2025-10-25T05:50:00Z"
    }
    mock_products.append(new_product)
    return new_product

@router.get("/{product_id}", response_model=Product)
def get_product(product_id: str):
    """Get a specific product - BYPASSED FOR NOW."""
    for product in mock_products:
        if product["id"] == product_id:
            return product
    return {"error": "Product not found"}

@router.put("/{product_id}", response_model=Product)
def update_product(product_id: str, product: ProductUpdate):
    """Update a product - BYPASSED FOR NOW."""
    for i, p in enumerate(mock_products):
        if p["id"] == product_id:
            updated_product = {**p, **product.dict(exclude_unset=True)}
            updated_product["updated_at"] = "2025-10-25T05:50:00Z"
            mock_products[i] = updated_product
            return updated_product
    return {"error": "Product not found"}

@router.delete("/{product_id}")
def delete_product(product_id: str):
    """Delete a product - BYPASSED FOR NOW."""
    global mock_products
    mock_products = [p for p in mock_products if p["id"] != product_id]
    return {"message": "Product deleted successfully"}
