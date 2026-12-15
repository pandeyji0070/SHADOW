FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    SHADOW_YOLO_MODEL_PATH=/opt/models/yolox_nano.onnx \
    SHADOW_YOLO_MODEL_TYPE=yolox

WORKDIR /app

COPY requirements.txt ./
RUN python -m pip install --no-cache-dir --upgrade pip \
    && python -m pip install --no-cache-dir -r requirements.txt

# Fetch the official YOLOX-Nano ONNX release and verify its pinned SHA-256.
RUN mkdir -p /opt/models \
    && python -c "import hashlib,pathlib,urllib.request; p=pathlib.Path('/opt/models/yolox_nano.onnx'); urllib.request.urlretrieve('https://github.com/Megvii-BaseDetection/YOLOX/releases/download/0.1.1rc0/yolox_nano.onnx',p); h=hashlib.sha256(p.read_bytes()).hexdigest(); expected='c789161ed43c8269fcd4e67c67eeeb4e80c622da2eb296a20bc6007bd18a0b7d'; assert h==expected, f'Model SHA-256 mismatch: {h}'"

COPY THIRD_PARTY_NOTICES.md /opt/models/THIRD_PARTY_NOTICES.md
COPY alembic.ini ./
COPY app ./app
COPY migrations ./migrations

EXPOSE 8080
CMD ["sh", "-c", "exec uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8080}"]
