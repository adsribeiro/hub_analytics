from fastapi import APIRouter, Depends
from typing import Any
from app.services.data_service import data_service
from app.api import deps
from app.models.models import User

router = APIRouter()

@router.get("/overview")
def get_overview(
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_overview()

@router.get("/sales-by-month")
def get_sales_by_month(
    limit: int = 12,
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_sales_by_month(limit=limit)

@router.get("/sales-by-brand")
def get_sales_by_brand(
    limit: int = 5,
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_sales_by_brand(limit=limit)

@router.get("/sales-by-category")
def get_sales_by_category(
    limit: int = 5,
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_sales_by_category(limit=limit)
