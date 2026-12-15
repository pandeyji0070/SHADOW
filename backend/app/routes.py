from pathlib import Path
import os
import tempfile

from fastapi import APIRouter, File, HTTPException, UploadFile
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.database import engine
from app.yolo import analyze_video

router = APIRouter()
MAX_VIDEO_BYTES = 25 * 1024 * 1024
ALLOWED_VIDEO_TYPES = {"video/mp4", "video/quicktime", "video/x-msvideo", "video/webm"}
ALLOWED_VIDEO_SUFFIXES = {".mp4", ".mov", ".avi", ".webm"}


@router.get("/")
def home():
    return {
        "project": "SHADOW",
        "message": "SHADOW Backend API",
        "status": "success",
    }


@router.get("/health/live")
def liveness_check():
    """Report that the API process is running without requiring database access."""
    return {
        "status": "healthy",
        "service": "SHADOW Backend",
    }


@router.get("/health")
def health_check():
    """Check API readiness by verifying PostgreSQL connectivity."""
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


@router.post("/api/detections/analyze")
async def detect_people(file: UploadFile = File(...)):
    """Sample an uploaded video and return YOLO person detections for human review."""
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in ALLOWED_VIDEO_SUFFIXES or file.content_type not in ALLOWED_VIDEO_TYPES:
        raise HTTPException(status_code=415, detail="Upload an MP4, MOV, AVI, or WebM video")

    temp_path = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:
            temp_path = temp_file.name
            total = 0
            while chunk := await file.read(1024 * 1024):
                total += len(chunk)
                if total > MAX_VIDEO_BYTES:
                    raise HTTPException(status_code=413, detail="Video exceeds the 25 MB upload limit")
                temp_file.write(chunk)
        if total == 0:
            raise HTTPException(status_code=400, detail="Uploaded video is empty")
        try:
            return analyze_video(temp_path)
        except RuntimeError as exc:
            raise HTTPException(status_code=503, detail=str(exc)) from exc
        except FileNotFoundError as exc:
            raise HTTPException(status_code=503, detail=str(exc)) from exc
        except ValueError as exc:
            raise HTTPException(status_code=422, detail=str(exc)) from exc
    finally:
        await file.close()
        if temp_path and os.path.exists(temp_path):
            os.unlink(temp_path)
