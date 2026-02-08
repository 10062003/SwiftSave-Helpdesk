from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.caso_routes import router as caso_router

app = FastAPI(title="SwiftSave Helpdesk API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(caso_router, prefix="/casos", tags=["Casos"])


