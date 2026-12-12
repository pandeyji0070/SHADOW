# SHADOW 👁️
### Intelligent Threat Pattern Detection System

**SHADOW** is a women’s safety-focused, AI-assisted video analysis project. Its goal is to help identify potentially concerning activity patterns in video footage and bring them to a human reviewer’s attention.

The project is being developed as a **decision-support system**. AI-generated detections or risk scores must never be treated as proof of intent or as a replacement for human judgement or emergency services.

---

## 🎯 Project vision

Build a privacy-conscious video analysis platform that can:

- Analyse uploaded video footage.
- Detect and track people across video frames.
- Identify activity patterns that may require attention.
- Present explainable alerts for human review.
- Maintain a record of reviewed incidents.

These are the project goals; most of the video-analysis workflow is still under development.

## 🚧 Current development status

The repository currently includes an initial FastAPI backend scaffold.

| Component | Current status |
|---|---|
| FastAPI application | ✅ Initial setup complete |
| Health and project-info routes | ✅ Available |
| SQLAlchemy detection model | ✅ Basic model defined |
| Environment-based database configuration | ✅ Configured |
| PostgreSQL connection and migrations | 🛠️ Pending |
| Video upload API | 🛠️ Planned |
| YOLO person detection | 🛠️ Planned |
| ByteTrack / DeepSORT tracking | 🛠️ Planned |
| Behaviour and risk analysis | 🛠️ Planned |
| React dashboard | 🛠️ Planned |
| Automated tests and deployment | 🛠️ Pending |

**Important:** There is no working video-upload, object-detection, tracking, or risk-scoring pipeline in the current code yet. The database model is defined, but database migrations/table initialization are not implemented.

## 🧰 Planned technology stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend API | Python, FastAPI |
| Database / ORM | PostgreSQL, SQLAlchemy |
| Person detection | YOLO |
| Object tracking | ByteTrack or DeepSORT |
| Data visualisation | Recharts |

The table describes the intended stack. Only the backend scaffold and its current dependencies are present in this repository today.

## 🏗️ Planned system flow

```text
Video Upload
     |
     v
FastAPI Backend
     |
     v
Video Processing
     |
     v
Person Detection (YOLO)
     |
     v
Object Tracking
(ByteTrack / DeepSORT)
     |
     v
Behaviour Pattern Analysis
     |
     v
Explainable Alert
     |
     v
Human Review Dashboard
     |
     v
Incident Record (PostgreSQL)
```

## 📁 Repository structure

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

## ⚙️ Run the backend locally

### Prerequisites

- Python 3.10 or later
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pandeyji0070/SHADOW.git
cd SHADOW/backend
```

### 2. Create and activate a virtual environment

**Windows (PowerShell):**

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a local `.env` file from the example:

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Open `.env` and set your PostgreSQL connection string:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/shadow_db
```

Replace `YOUR_PASSWORD` with your local PostgreSQL password and make sure the `shadow_db` database exists before adding database-backed functionality.

**Security:** Never commit your real `.env` file, passwords, API keys, or other secrets. The repository's `.gitignore` already excludes `.env`.

### 5. Start the API

Run this command from the `backend` directory:

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

- API root: [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- Interactive API docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- Health check: [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health)

## 🔌 Available API routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Basic backend status |
| GET | `/health` | Health-check response |
| GET | `/api/info` | Project name, version, and status |

These are the only application routes currently implemented. Video upload and detection routes will be added in later development stages.

## 🗺️ Roadmap

- [x] Initialise the FastAPI backend
- [x] Add the initial SQLAlchemy detection model
- [x] Move database configuration to environment variables
- [ ] Add PostgreSQL connectivity checks and migrations
- [ ] Build a secure video-upload and validation API
- [ ] Integrate YOLO for person detection
- [ ] Integrate ByteTrack / DeepSORT for object tracking
- [ ] Develop explainable activity-pattern analysis
- [ ] Add human review and incident-management workflows
- [ ] Build the React dashboard
- [ ] Add automated tests and deployment configuration

## 🔐 Safety, privacy and responsible AI

SHADOW is intended to support human review, not make definitive accusations or autonomous decisions.

- Detection systems can produce false positives and false negatives.
- A model score is an indicator for review, not proof that someone intends harm.
- Keep a human reviewer involved before an alert is treated as an incident.
- Restrict access to uploaded footage and incident records.
- Define retention and deletion policies for video and personal data.
- Follow applicable privacy, data-protection, and surveillance laws.

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome. Please open an issue to discuss a significant feature or architectural change before submitting a pull request.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <b>SHADOW — Building safer spaces through responsible AI.</b>
</p>
