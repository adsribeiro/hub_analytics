from fastapi import APIRouter

from app.api.v1.endpoints import auth, analytics, datasets, users

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
api_router.include_router(datasets.router, prefix="/datasets", tags=["datasets"])
