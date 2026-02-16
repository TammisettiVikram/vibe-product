from fastapi import APIRouter, Query
from typing import List
from app.data import ITEMS
from app.models import Item

router = APIRouter(prefix="/api/items", tags=["items"])

@router.get("/", response_model=List[Item])
def get_items(q: str | None = Query(None, description="Search query")):
    """
    Returns items filtered by search query across name, description, category, and tag.
    Case-insensitive.
    """

    if not q:
        return ITEMS

    query = q.lower()

    filtered = [
        item for item in ITEMS
        if query in item.name.lower()
        or query in item.description.lower()
        or query in item.category.lower()
        or query in item.tag.lower()
    ]

    return filtered
