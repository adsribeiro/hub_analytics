from datetime import timedelta
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import Session, select
from pydantic import BaseModel, EmailStr

from app.db.session import get_session
from app.core import security
from app.core.config import settings
from app.models.models import User, UserPreferences
from app.api import deps

router = APIRouter()

class Token(BaseModel):
    access_token: str
    token_type: str

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str = None

class UserOut(BaseModel):
    id: int
    email: EmailStr
    name: str = None
    is_active: bool
    is_superuser: bool

    class Config:
        from_attributes = True

class RegisterResponse(Token):
    user: UserOut

@router.post("/register", response_model=RegisterResponse)
def register(
    *,
    session: Session = Depends(get_session),
    user_in: UserCreate
) -> Any:
    user = session.exec(select(User).where(User.email == user_in.email)).first()
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this username already exists in the system.",
        )
    user = User(
        email=user_in.email,
        hashed_password=security.get_password_hash(user_in.password),
        name=user_in.name,
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    
    # Create default preferences
    prefs = UserPreferences(user_id=user.id)
    session.add(prefs)
    session.commit()
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {
        "access_token": security.create_access_token(
            user.id, expires_delta=access_token_expires
        ),
        "token_type": "bearer",
        "user": user
    }

class LoginSchema(BaseModel):
    email: EmailStr
    password: str

class LoginResponse(Token):
    user: UserOut

@router.post("/login", response_model=LoginResponse)
def login(
    *,
    session: Session = Depends(get_session),
    login_in: LoginSchema
) -> Any:
    user = session.exec(select(User).where(User.email == login_in.email)).first()
    if not user or not security.verify_password(login_in.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    elif not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {
        "access_token": security.create_access_token(
            user.id, expires_delta=access_token_expires
        ),
        "token_type": "bearer",
        "user": user
    }

@router.get("/me", response_model=UserOut)
def read_user_me(
    current_user: User = Depends(deps.get_current_user),
) -> Any:
    return current_user
