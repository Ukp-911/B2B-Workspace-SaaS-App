from fastapi import FastAPI
from src.database.connections import engine,Base
from src.auth.routes import auth_routes
from src.Users.routes import app_routes
from fastapi.middleware.cors import CORSMiddleware
app=FastAPI()

origins = [
    "http://localhost:5173"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_routes,prefix="/auth")
app.include_router(app_routes,prefix="/users")

Base.metadata.create_all(bind=engine)