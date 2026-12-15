<div align="center">

<img src="assets/shadow-banner.svg" alt="SHADOW — Intelligent Threat Pattern Detection System" width="100%" />

[![Project Status](https://img.shields.io/badge/status-early%20development-orange?style=for-the-badge)](https://github.com/pandeyji0070/SHADOW)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/API-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

*Safer spaces. Smarter awareness. Responsible AI.*

</div>

---

## 📌 Contents

- [About SHADOW](#-about-shadow)
- [The vision](#-the-vision)
- [How it is intended to work](#-how-it-is-intended-to-work)
- [Technology stack](#-technology-stack)
- [Current project status](#-current-project-status)
- [Getting started](#-getting-started)
- [Current API endpoints](#-current-api-endpoints)
- [Project structure](#-project-structure)
- [Development roadmap](#-development-roadmap)
- [Responsible AI, safety and privacy](#-responsible-ai-safety-and-privacy)
- [Contributing](#-contributing)
- [License](#-license)

---

## 👁️ About SHADOW

**SHADOW** is a women’s safety-focused, AI-assisted video analysis project. It is being designed to analyse video footage, follow activity across frames, and highlight potentially concerning patterns for **human review**.

The goal is to help reviewers notice situations that may need attention—not to make accusations, identify a person as dangerous, or replace emergency response.

> **SHADOW is a decision-support concept. An AI detection or risk score is never proof of intent.**

## 🎯 The vision

The longer-term goal is to build a platform that can:

- Accept video footage through a secure upload workflow.
- Detect people and track their movement across frames.
- Analyse selected activity patterns over time.
- Generate explainable events that a reviewer can inspect.
- Record reviewed incidents with appropriate access and retention controls.

These are intended capabilities. They are not all implemented in the current repository.

## 🔄 How it is intended to work

The following diagram shows the **planned workflow**, not a currently operational pipeline.

<p align="center">
  <img src="assets/shadow-architecture.svg" alt="Planned SHADOW system architecture, from video input through detection and tracking to human review and PostgreSQL incident records" width="100%" />
</p>

## 🧰 Technology stack

| Layer | Planned technology | Purpose |
|---|---|---|
| Frontend | React.js, Tailwind CSS | Review dashboard and user interface |
| Backend | Python, FastAPI | API and application logic |
| Database | PostgreSQL | Structured incident and detection records |
| ORM | SQLAlchemy | Database interaction |
| Person detection | YOLO | Detect people in video frames |
| Object tracking | ByteTrack / DeepSORT | Maintain object tracks across frames |
| Visualisation | Recharts | Display review and analysis data |

*The repository includes a React dashboard and an optional YOLO ONNX person-detection endpoint. Tracking, activity-pattern analysis, incident persistence, and live incident data are not implemented.*

## 🚧 Current project status

| Component | Status |
|---|---|
| FastAPI application | ✅ Initial scaffold |
| Home, health and project-info routes | ✅ Implemented |
| SQLAlchemy detection model | ✅ Basic model defined |
| Environment-based database configuration | ✅ Added |
| PostgreSQL health connectivity and initial Alembic migration | ✅ Implemented |
| Video upload and validation | ✅ Implemented (25 MB limit; temporary files removed after processing) |
| YOLO person detection | ✅ Implemented (YOLOX-Nano ONNX model bundled in API image; CPU inference) |
| ByteTrack / DeepSORT tracking | ⬜ Planned |
| Activity-pattern analysis | ⬜ Planned |
| React dashboard interface | ✅ Initial UI preview (sample data) |
| Backend CI, PostgreSQL migration and health check | ✅ Configured |
| Backend route tests (home and database health) | ✅ Configured |
| Python dependency audit | ✅ Configured |
| Live incident data and review actions | ⬜ Planned |
| GitHub Pages frontend | ✅ Published (manual redeployment) |
| API container and configurable CORS | ✅ Ready to deploy |
| Render free-service blueprint and Neon database instructions | ✅ Prepared (service provisioning required) |

**Current limitations:** Person detection uses the bundled YOLOX-Nano model on CPU. Tracking, incident storage, and activity/risk analysis are not implemented. Database migrations create only the initial schema.

---

## 🚀 Getting started

Follow these steps to run the backend API and the early frontend dashboard locally.

### Prerequisites

- Python 3.10 or later
- Git
- PostgreSQL (needed for database readiness and schema migrations)

### 1. Clone the repository

```bash
git clone https://github.com/pandeyji0070/SHADOW.git
cd SHADOW/backend
```

### 2. Create a virtual environment

**Windows (PowerShell)**

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
```

**macOS / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Configure the database (for database-backed development)

Copy the example environment file:

**Windows (PowerShell)**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux**

```bash
cp .env.example .env
```

Edit `.env` and set your local PostgreSQL connection string:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/shadow_db
```

Replace `YOUR_PASSWORD` with your PostgreSQL password and create the `shadow_db` database. `/health/live` checks whether the API process is running; `/health` checks database readiness.

> Keep your real `.env` file private. Never commit passwords, API keys, or other secrets. The repository's `.gitignore` excludes `.env`.

### 5. Apply database migrations

From the `backend` directory, create or update the schema:

```bash
alembic upgrade head
```

The initial migration creates the `detections` table. Future schema changes should be added as new migration revisions.

### 6. Run the API

From the `backend` directory:

```bash
uvicorn app.main:app --reload
```

The local API will be available at:

| Resource | URL |
|---|---|
| API root | http://127.0.0.1:8000/ |
| Interactive Swagger docs | http://127.0.0.1:8000/docs |
| API liveness | http://127.0.0.1:8000/health/live |
| Database readiness | http://127.0.0.1:8000/health |

`/health/live` does not require a database connection. `/health` verifies PostgreSQL connectivity and returns 503 while the database is unavailable. Neither endpoint runs video analysis.

### Run the frontend dashboard

Open a **second terminal** from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite address shown in the terminal (normally [http://localhost:5173](http://localhost:5173)).

For the live API status indicator to work locally, keep the FastAPI server running on `http://127.0.0.1:8000`. The Vite development proxy forwards the `/health` request to that backend.

The dashboard still contains illustrative metrics and incident rows. Its Video Analysis page uploads a selected clip to `POST /api/detections/analyze`; the API samples up to 120 frames (one per second), runs person detection, returns bounding boxes/confidence, and deletes its temporary upload file. The deployed API image includes a pinned YOLOX-Nano ONNX model and uses it by default. Local runs can download the same model as described below.

### Publish the static web app with GitHub Pages

1. In the repository, open **Settings → Pages** and set the build source to **GitHub Actions**.
2. In the **Actions** tab, run **Deploy SHADOW web app** on `main` when you want to publish.
3. GitHub Pages serves the frontend at `https://pandeyji0070.github.io/SHADOW/`.

Deployment is manual, so merging code alone does not publish new builds. The public site is a static demo with illustrative data; video selection stays in the browser and there is no live incident API.

### Deploy the API with Render and Neon

A ready-to-import blueprint is in `render.yaml`. It pins the API to Render's free web-service plan, sets the GitHub Pages CORS origin, and asks for the database URL as an external secret. It does not create a paid database.

1. Create a PostgreSQL project in Neon and copy its connection string. Keep the string private; it contains database credentials.
2. In Render, choose **New → Blueprint**, connect the SHADOW repository, and deploy using `render.yaml`. Choose the **Free** plan if the UI asks; do not select any paid option.
3. When prompted, paste the Neon connection string into the `DATABASE_URL` secret field in Render. The container starts the API without connecting to PostgreSQL, and Render checks `/health/live`. Run `alembic upgrade head` as a separate Render one-off job after the database connection is working; a database authentication issue will not prevent the API process from starting.
4. After deployment, copy the Render service's HTTPS URL. In GitHub **Settings → Secrets and variables → Actions → Variables**, set `VITE_API_BASE_URL` to that URL (without a trailing slash).
5. Run **Deploy SHADOW web app** from Actions to publish the frontend with its API URL. Confirm the dashboard reports the API as healthy.

Render's free web services spin down when idle and can take about a minute to wake up. Its free Postgres databases expire after 30 days, so use Neon for the database instead. Free hosting is suitable for a preview, not a production safety service. Never put the Neon connection string in GitHub or the repository.

The API also exposes `POST /api/detections/analyze` for bounded video uploads and YOLO person detection. The Docker image includes an Apache-2.0 licensed YOLOX-Nano model, downloaded from the official release and checksum-verified during the image build. A healthy database connection is not required for inference. Render uses `/health/live` so a database outage does not mark the API process itself as failed. Database-dependent features remain unavailable until `/health` is healthy.

## 🔌 Current API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Basic backend response |
| `GET` | `/health/live` | API process liveness; does not require the database |
| `GET` | `/health` | Database readiness; returns 503 if PostgreSQL is unavailable |
| `GET` | `/api/info` | Project name, version and development status |
| `POST` | `/api/detections/analyze` | Sample uploaded video and return YOLO person detections (25 MB maximum) |

Use the interactive [Swagger UI](http://127.0.0.1:8000/docs) after starting the server to inspect the available routes.

## 📁 Project structure

```text
SHADOW/
├── assets/
│   ├── shadow-banner.svg
│   └── shadow-architecture.svg
├── backend/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── .env.example
│   ├── requirements.txt
│   ├── alembic.ini
│   ├── migrations/
│   │   ├── env.py
│   │   └── versions/
│   └── app/
│       ├── __init__.py
│       ├── database.py
│       ├── main.py
│       ├── models.py
│       └── routes.py
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── .gitignore
├── LICENSE
├── README.md
└── render.yaml
```

## 🗺️ Development roadmap

- [x] Initialise the FastAPI backend
- [x] Add the initial SQLAlchemy detection model
- [x] Configure database credentials through environment variables
- [x] Add PostgreSQL connectivity checks and initial database migration
- [x] Build bounded video-upload and file-validation endpoint
- [x] Integrate optional ONNX YOLO person detection
- [ ] Integrate ByteTrack / DeepSORT object tracking
- [ ] Design explainable activity-pattern analysis
- [ ] Add human review and incident-management workflows
- [x] Build the initial React + Tailwind dashboard UI preview
- [ ] Connect live incident data and video-upload APIs
- [x] Add backend CI for dependency installation, syntax compilation and health endpoint smoke checks
- [x] Add Python dependency vulnerability auditing
- [x] Add backend route tests to CI for home and database health checks
- [x] Add a GitHub Pages workflow for the static frontend
- [x] Enable GitHub Pages and publish the static frontend
- [x] Add a container build and explicit CORS configuration for the API
- [ ] Deploy the API with PostgreSQL and connect the frontend

## 🔐 Responsible AI, safety and privacy

SHADOW is intended to support human review—not to make autonomous safety decisions.

- **Human oversight:** An alert should be reviewed by a person before it is treated as an incident.
- **No assumptions of intent:** A detected movement or model score must not be treated as proof of harmful intent.
- **Model limitations:** Computer-vision systems can produce false positives and false negatives.
- **Data protection:** Uploaded footage and incident records should have restricted access.
- **Retention:** Data should be retained only as long as there is a defined, legitimate need.
- **Legal compliance:** Any real-world deployment must follow applicable privacy, data-protection and surveillance laws.

## 🤝 Contributing

Ideas, suggestions and bug reports are welcome.

1. Open an issue describing the proposed change.
2. Discuss significant features or architecture changes before implementation.
3. Submit a pull request with a clear description and relevant tests.

Please keep contributions aligned with SHADOW’s safety-first and privacy-conscious approach.

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

**SHADOW 👁️**

*Safer spaces. Smarter awareness. Responsible AI.*

[Repository](https://github.com/pandeyji0070/SHADOW) · [Issues](https://github.com/pandeyji0070/SHADOW/issues)

</div>


### YOLO person detection

The API container downloads the official Megvii YOLOX-Nano ONNX release (Apache-2.0) during its build and verifies a pinned SHA-256 before packaging it. The image sets `SHADOW_YOLO_MODEL_PATH=/opt/models/yolox_nano.onnx` and `SHADOW_YOLO_MODEL_TYPE=yolox`, so no manual model upload or Render setting is needed. The model license and attribution are included in `backend/THIRD_PARTY_NOTICES.md` and the container image.

For local inference, download the same official model and set those two environment variables. To use a compatible YOLOv5/YOLOv8 model instead, set `SHADOW_YOLO_MODEL_TYPE=generic` and point `SHADOW_YOLO_MODEL_PATH` to that model file.

The upload endpoint accepts MP4, MOV, AVI, or WebM up to 25 MB, samples at most 120 frames, and returns person bounding boxes with confidence scores. It does not infer intent, danger, or incidents. Treat results as imperfect signals for human review, and only upload footage you are authorized to process.

The endpoint is documented in Swagger at `/docs` as `POST /api/detections/analyze`. For a static frontend, set `VITE_API_BASE_URL` to the API origin and include that frontend origin in `CORS_ORIGINS`.
