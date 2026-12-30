from fastapi import APIRouter, Depends, HTTPException,Cookie
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from src.database.connections import get_db
from src.Users.schemas import (
    Register_response,
    refresh_request,
    Refresh_response,
    Usercreate,
)
from src.database.models import Users
from .auth import hash_pswd, verify_pswd
from fastapi.security import OAuth2PasswordRequestForm
from src.auth.auth import create_token, verify_refresh

auth_routes = APIRouter()


@auth_routes.post("/register", response_model=Register_response)
def register_user(user_detail: Usercreate, db: Session = Depends(get_db)):
    existing_user = db.query(Users).filter(Users.email == user_detail.email).first()
    if existing_user is not None:
        raise HTTPException(status_code=409, detail="email already exists")
    else:
        new_user = Users(
            username=user_detail.username,
            email=user_detail.email,
            password=hash_pswd(user_detail.password),
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return {"message": "user created", "user": new_user}


@auth_routes.post("/login")
def login(
    login_detail: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    user = db.query(Users).filter(login_detail.username == Users.email).first()
    if user is None:
        raise HTTPException(status_code=401, detail={"message": "invalid credentials"})
    else:
        if not verify_pswd(login_detail.password, user.password):
            raise HTTPException(
                status_code=401, detail={"message": "invalid Password"}
            )
        access_token_creation_details = {
            "uid": str(user.uid),
            "username": user.username,
            "email": user.email,
            "token_type": "access",
        }
        refresh_token_creation_details = {
            "uid": str(user.uid),
            "username": user.username,
            "email": user.email,
            "token_type": "refresh",
        }
        access_token = create_token(access_token_creation_details)
        refresh_token = create_token(refresh_token_creation_details)
        response = JSONResponse(
            content={"access_token": access_token, "token_type": "bearer"}
        )
        response.set_cookie(
            key="refresh_tok",
            value=refresh_token,
            max_age=7 * 24 * 60 * 60,
            httponly=True,
            secure=False,
            
        )
        return response


@auth_routes.post("/refresh", response_model=Refresh_response)
def refresh(refresh_tok: str | None = Cookie(default=None), db: Session = Depends(get_db)):
    return {"status": "Success", "access_token": verify_refresh(refresh_tok, db)}
