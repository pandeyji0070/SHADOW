"""Optional ONNX YOLO video inference for SHADOW.

Configure SHADOW_YOLO_MODEL_PATH with a compatible YOLO ONNX model. No
weights are bundled or downloaded by this application.
"""
import os
from functools import lru_cache
from pathlib import Path
from typing import Any

import cv2
import numpy as np
import onnxruntime as ort


@lru_cache(maxsize=2)
def _session(model_path: str) -> ort.InferenceSession:
    path = Path(model_path)
    if not path.is_file():
        raise FileNotFoundError("Configured YOLO model file was not found")
    return ort.InferenceSession(str(path), providers=["CPUExecutionProvider"])


def _decode(output: np.ndarray, width: int, height: int, input_size: int) -> list[dict[str, Any]]:
    values = np.asarray(output)
    values = np.squeeze(values)
    if values.ndim != 2:
        raise ValueError("Unsupported YOLO ONNX output shape")
    # Common YOLOv8 export is [84, N]; YOLOv5 exports [N, 85].
    if values.shape[0] < values.shape[1] and values.shape[0] in (84, 85, 5, 6):
        values = values.T

    boxes, scores = [], []
    for row in values:
        if len(row) == 6:  # end-to-end export: x1,y1,x2,y2,score,class
            x1, y1, x2, y2, score, class_id = row
            if int(class_id) != 0 or score < 0.25:
                continue
            x, y, w, h = x1, y1, x2 - x1, y2 - y1
        elif len(row) >= 5:
            # YOLOv5 has objectness; YOLOv8 has class scores only.
            if len(row) == 85:
                objectness = float(row[4])
                class_scores = row[5:]
                score = objectness * float(class_scores[0])
                class_id = int(np.argmax(class_scores))
            else:
                class_scores = row[4:]
                class_id = int(np.argmax(class_scores))
                score = float(class_scores[class_id])
            if class_id != 0 or score < 0.25:
                continue
            cx, cy, w, h = map(float, row[:4])
            x, y = cx - w / 2, cy - h / 2
        else:
            continue
        scale_x, scale_y = width / input_size, height / input_size
        boxes.append([
            max(0, int(x * scale_x)), max(0, int(y * scale_y)),
            max(1, int((x + w) * scale_x) - max(0, int(x * scale_x))),
            max(1, int((y + h) * scale_y) - max(0, int(y * scale_y))),
        ])
        scores.append(float(score))

    indices = cv2.dnn.NMSBoxes(boxes, scores, 0.25, 0.45)
    detections = []
    for index in np.asarray(indices).reshape(-1) if len(indices) else []:
        x, y, w, h = boxes[int(index)]
        detections.append({
            "class": "person",
            "confidence": round(scores[int(index)], 4),
            "box": {"x": x, "y": y, "width": w, "height": h},
        })
    return detections


def analyze_video(video_path: str, max_frames: int = 120) -> dict[str, Any]:
    model_path = os.getenv("SHADOW_YOLO_MODEL_PATH")
    if not model_path:
        raise RuntimeError("SHADOW_YOLO_MODEL_PATH is not configured")
    session = _session(model_path)
    input_meta = session.get_inputs()[0]
    shape = input_meta.shape
    size = int(shape[-1]) if isinstance(shape[-1], int) else 640
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise ValueError("Uploaded file could not be decoded as a video")
    fps = cap.get(cv2.CAP_PROP_FPS)
    stride = max(1, int(round(fps))) if fps and fps > 0 else 1
    frame_index = 0
    processed = 0
    frames = []
    try:
        while processed < max_frames:
            ok, frame = cap.read()
            if not ok:
                break
            if frame_index % stride == 0:
                height, width = frame.shape[:2]
                resized = cv2.resize(frame, (size, size), interpolation=cv2.INTER_LINEAR)
                tensor = cv2.cvtColor(resized, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
                tensor = np.transpose(tensor, (2, 0, 1))[None, ...]
                outputs = session.run(None, {input_meta.name: tensor})
                detections = _decode(outputs[0], width, height, size)
                if detections:
                    frames.append({
                        "time_seconds": round(frame_index / fps, 3) if fps and fps > 0 else frame_index,
                        "detections": detections,
                    })
                processed += 1
            frame_index += 1
    finally:
        cap.release()
    if processed == 0:
        raise ValueError("No decodable video frames were found")
    return {
        "model": Path(model_path).name,
        "frames_sampled": processed,
        "frames_with_people": len(frames),
        "detections": frames,
        "notice": "Person detections only; this does not infer intent, danger, or incidents. Human review is required.",
    }
