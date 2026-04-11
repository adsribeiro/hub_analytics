from fastapi import APIRouter, Depends, Query
from typing import Any, Optional
from app.services.data_service import data_service
from app.api import deps
from app.models.models import User

router = APIRouter()

class FilterParams:
    def __init__(
        self,
        ano: Optional[int] = Query(None),
        mes: Optional[int] = Query(None),
        gerente: Optional[str] = Query(None),
        supervisor: Optional[str] = Query(None),
        representante: Optional[str] = Query(None),
        uf: Optional[str] = Query(None)
    ):
        self.ano = ano
        self.mes = mes
        self.gerente = gerente
        self.supervisor = supervisor
        self.representante = representante
        self.uf = uf

    def to_dict(self):
        return {k: v for k, v in self.__dict__.items() if v is not None}

@router.get("/overview")
def get_overview(
    filters: FilterParams = Depends(),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_overview(**filters.to_dict())

@router.get("/sales-by-month")
def get_sales_by_month(
    limit: int = 12,
    filters: FilterParams = Depends(),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_sales_by_month(limit=limit, **filters.to_dict())

@router.get("/sales-by-brand")
def get_sales_by_brand(
    limit: int = 5,
    filters: FilterParams = Depends(),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_sales_by_brand(limit=limit, **filters.to_dict())

@router.get("/detailed-sales")
def get_detailed_sales(
    limit: int = 100,
    filters: FilterParams = Depends(),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_detailed_sales(limit=limit, **filters.to_dict())

@router.get("/commissions")
def get_commissions(
    filters: FilterParams = Depends(),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_commissions(**filters.to_dict())

@router.get("/regional")
def get_regional_sales(
    filters: FilterParams = Depends(),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_regional_sales(**filters.to_dict())

@router.get("/filters")
def get_filter_options(
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    """Returns available options for all filters."""
    return data_service.get_filter_options()
