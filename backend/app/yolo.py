"""CPU ONNX YOLO person detection for SHADOW.

The deployment image defaults to the Apache-2.0 YOLOX-Nano model. Other
YOLOv5/v8 compatible models can still be selected with model type "generic".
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


def _nms_detections(boxes: list[list[int]], scores: list[float]) -> list[dict[str, Any]]:
    indices = cv2.dnn.NMSBoxes(boxes, scores, 0.25, 0.45)
    detections = []
    for index in np.asarray(indices).reshape(-1) if len(indices) else []:
        x, y, width, height = boxes[int(index)]
        detections.append({
            "class": "person",
            "confidence": round(scores[int(index)], 4),
            "box": {"x": x, "y": y, "width": width, "height": height},
        })
    return detections


def _decode_yolox(
    output: np.ndarray, width: int, height: int, input_size: int, scale: float
) -> list[dict[str, Any]]:
    """Decode YOLOX raw [cx,cy,w,h,obj,class...] outputs for COCO person class 0."""
    values = np.squeeze(np.asarray(output))
    if values.ndim != 2 or values.shape[1] != 85:
        raise ValueError("Unsupported YOLOX output shape; expected [N,85] COCO output")

    grids = []
    strides = []
    for stride in (8, 16, 32):
        grid_h, grid_w = input_size // stride, input_size // stride
        yv, xv = np.meshgrid(np.arange(grid_h), np.arange(grid_w), indexing="ij")
        grids.append(np.stack((xv, yv), axis=-1).reshape(-1, 2))
        strides.append(np.full((grid_h * grid_w, 1), stride))
    grid = np.concatenate(grids, axis=0).astype(np.float32)
    stride_values = np.concatenate(strides, axis=0).astype(np.float32)
    if len(values) != len(grid):
        raise ValueError("YOLOX output row count does not match the model input size")

    centers = (values[:, :2] + grid) * stride_values
    sizes = np.exp(np.clip(values[:, 2:4], -20, 20)) * stride_values
    scores = values[:, 4] * values[:, 5]
    selected = np.flatnonzero(scores >= 0.25)

    boxes: list[list[int]] = []
    confidence: list[float] = []
    for index in selected:
        x1 = int(np.floor((centers[index, 0] - sizes[index, 0] / 2) / scale))
        y1 = int(np.floor((centers[index, 1] - sizes[index, 1] / 2) / scale))
        x2 = int(np.ceil((centers[index, 0] + sizes[index, 0] / 2) / scale))
        y2 = int(np.ceil((centers[index, 1] + sizes[index, 1] / 2) / scale))
        x1, y1 = max(0, x1), max(0, y1)
        x2, y2 = min(width, x2), min(height, y2)
        if x2 > x1 and y2 > y1:
            boxes.append([x1, y1, x2 - x1, y2 - y1])
            confidence.append(float(scores[index]))
    return _nms_detections(boxes, confidence)


def _decode_generic(
    output: np.ndarray, width: int, height: int, input_size: int
) -> list[dict[str, Any]]:
    values = np.squeeze(np.asarray(output))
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
            x, y, box_width, box_height = x1, y1, x2 - x1, y2 - y1
        elif len(row) >= 5:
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
            cx, cy, box_width, box_height = map(float, row[:4])
            x, y = cx - box_width / 2, cy - box_height / 2
        else:
            continue
        scale_x, scale_y = width / input_size, height / input_size
        x1, y1 = max(0, int(x * scale_x)), max(0, int(y * scale_y))
        boxes.append([
            x1, y1,
            max(1, int((x + box_width) * scale_x) - x1),
            max(1, int((y + box_height) * scale_y) - y1),
        ])
        scores.append(float(score))
    return _nms_detections(boxes, scores)


def analyze_video(video_path: str, max_frames: int = 120) -> dict[str, Any]:
    model_path = os.getenv("SHADOW_YOLO_MODEL_PATH")
    if not model_path:
        raise RuntimeError("SHADOW_YOLO_MODEL_PATH is not configured")
    model_type = os.getenv("SHADOW_YOLO_MODEL_TYPE", "generic").strip().lower()
    session = _session(model_path)
    input_meta = session.get_inputs()[0]
    shape = input_meta.shape
    if len(shape) != 4:
        raise ValueError("YOLO model input must be a four-dimensional NCHW tensor")
    size = int(shape[2]) if isinstance(shape[2], int) else 640
    width_size = int(shape[3]) if isinstance(shape[3], int) else size
    if size != width_size:
        raise ValueError("Only square YOLO model inputs are supported")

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
                if model_type == "yolox":
                    scale = min(size / width, size / height)
                    resized_width = max(1, int(width * scale))
                    resized_height = max(1, int(height * scale))
                    resized = cv2.resize(frame, (resized_width, resized_height), interpolation=cv2.INTER_LINEAR)
                    canvas = np.full((size, size, 3), 114, dtype=np.uint8)
                    canvas[:resized_height, :resized_width] = resized
                    tensor = np.transpose(canvas.astype(np.float32), (2, 0, 1))[None, ...]
                else:
                    scale = 1.0
                    resized = cv2.resize(frame, (size, size), interpolation=cv2.INTER_LINEAR)
                    tensor = cv2.cvtColor(resized, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
                    tensor = np.transpose(tensor, (2, 0, 1))[None, ...]

                outputs = session.run(None, {input_meta.name: tensor})
                if model_type == "yolox":
                    detections = _decode_yolox(outputs[0], width, height, size, scale)
                else:
                    detections = _decode_generic(outputs[0], width, height, size)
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
