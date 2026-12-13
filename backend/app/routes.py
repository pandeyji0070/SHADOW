from fastapi import APIRouter, HTTPException
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.database import engine

router = APIRouter()


@router.get("/")
def home():
    return {
        "project": "SHADOW",
        "message": "SHADOW Backend API",
        "status": "success",
    }


@router.get("/health")
def health_check():
    """Check both API liveness and PostgreSQL connectivity."""
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=503,
            detail={"status": "unhealthy", "database": "unavailable"},
        ) from exc

    return {
        "status": "healthy",
        "service": "SHADOW Backend",
        "database": "connected",
    }
