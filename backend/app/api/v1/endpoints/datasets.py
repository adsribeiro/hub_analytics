from fastapi import APIRouter, Depends
from typing import Any
from app.services.data_service import data_service
from app.api import deps
from app.models.models import User

router = APIRouter()

@router.get("/preview")
def get_preview(
    n_rows: int = 5,
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    return data_service.get_preview(n_rows=n_rows)
