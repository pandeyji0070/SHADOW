<div align="center">

# SHADOW 👁️
### Intelligent Threat Pattern Detection System

**A responsible-AI approach to video-based safety monitoring.**

[![Project Status](https://img.shields.io/badge/status-early%20development-orange?style=for-the-badge)](https://github.com/pandeyji0070/SHADOW)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/API-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

*Building safer spaces through responsible AI.*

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

```mermaid
flowchart TD
    A[Video input] --> B[Secure upload API]
    B --> C[Frame extraction]
    C --> D[Person detection - YOLO]
    D --> E[Object tracking - ByteTrack / DeepSORT]
    E --> F[Activity-pattern analysis]
    F --> G[Explainable event for review]
    G --> H[Human review dashboard]
    H --> I[(Incident records - PostgreSQL)]
```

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

*The table describes the intended stack. The current codebase contains the initial FastAPI backend and SQLAlchemy model scaffold; the computer-vision pipeline and frontend are not implemented yet.*

## 🚧 Current project status

| Component | Status |
|---|---|
| FastAPI application | ✅ Initial scaffold |
| Home, health and project-info routes | ✅ Implemented |
| SQLAlchemy detection model | ✅ Basic model defined |
| Environment-based database configuration | ✅ Added |
| Live PostgreSQL connection and migrations | ⏳ Pending |
| Video upload and validation | ⬜ Planned |
| YOLO person detection | ⬜ Planned |
| ByteTrack / DeepSORT tracking | ⬜ Planned |
| Activity-pattern analysis | ⬜ Planned |
| Human review dashboard | ⬜ Planned |
| Automated tests and deployment | ⬜ Pending |

**Current limitation:** There is no working video-upload, detection, tracking, or risk-analysis pipeline yet. Database table creation and migrations are also not wired into the application.

---

## 🚀 Getting started

Follow these steps to run the current backend scaffold locally.

### Prerequisites

- Python 3.10 or later
- Git
- PostgreSQL (needed when database-backed features are wired in)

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

Replace `YOUR_PASSWORD` with your PostgreSQL password and create the `shadow_db` database before using database-backed features.

> Keep your real `.env` file private. Never commit passwords, API keys, or other secrets. The repository's `.gitignore` excludes `.env`.

### 5. Run the API

From the `backend` directory:

```bash
uvicorn app.main:app --reload
```

The local API will be available at:

| Resource | URL |
|---|---|
| API root | http://127.0.0.1:8000/ |
| Interactive Swagger docs | http://127.0.0.1:8000/docs |
| Health check | http://127.0.0.1:8000/health |

The current health-check scaffold does not yet run video analysis.

## 🔌 Current API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Basic backend response |
| `GET` | `/health` | Backend health status |
| `GET` | `/api/info` | Project name, version and development status |

Use the interactive [Swagger UI](http://127.0.0.1:8000/docs) after starting the server to inspect the available routes.

## 📁 Project structure

```text
SHADOW/
├── backend/
│   ├── .env.example
│   ├── requirements.txt
│   └── app/
│       ├── __init__.py
│       ├── database.py
│       ├── main.py
│       ├── models.py
│       └── routes.py
├── .gitignore
├── LICENSE
└── README.md
```

## 🗺️ Development roadmap

- [x] Initialise the FastAPI backend
- [x] Add the initial SQLAlchemy detection model
- [x] Configure database credentials through environment variables
- [ ] Add PostgreSQL connectivity checks and database migrations
- [ ] Build secure video-upload and file-validation endpoints
- [ ] Integrate YOLO person detection
- [ ] Integrate ByteTrack / DeepSORT object tracking
- [ ] Design explainable activity-pattern analysis
- [ ] Add human review and incident-management workflows
- [ ] Develop the React dashboard
- [ ] Add automated tests, security checks and deployment configuration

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
