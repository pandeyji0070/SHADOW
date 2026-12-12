# SHADOW 👁️

### Intelligent Threat Pattern Detection System

SHADOW is an AI-powered video-analysis project intended to identify potentially concerning behavioural patterns and support timely review. It is a decision-support tool, not a substitute for emergency services or human judgement.

## Project status

The repository currently contains an initial FastAPI backend scaffold and a basic SQLAlchemy detection model. Video ingestion, computer-vision inference, tracking, frontend integration, and production deployment are not implemented yet.

## Current backend stack

| Component | Technology |
|---|---|
| API | FastAPI |
| Database layer | SQLAlchemy |
| Database | PostgreSQL |
| Runtime | Python |
| Input (planned) | Uploaded video |
| Detection (planned) | YOLO + object tracking |

## Repository structure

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

## Run the backend locally

Requirements: Python 3.10+ and a running PostgreSQL instance.

1. Open a terminal in the repository and enter the backend folder:

   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:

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

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Create your local environment file:

   **Windows (PowerShell):**
   ```powershell
   Copy-Item .env.example .env
   ```

   **macOS / Linux:**
   ```bash
   cp .env.example .env
   ```

5. Edit `.env` and set `DATABASE_URL` to your PostgreSQL connection string. Example format:

   ```text
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/shadow_db
   ```

   Create the `shadow_db` database in PostgreSQL before connecting. Never commit your real `.env` file or credentials.

6. Start the API:

   ```bash
   uvicorn app.main:app --reload
   ```

Open the interactive API documentation at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs). The current scaffold exposes `/`, `/health`, and `/api/info`.

## Development roadmap

- [x] Initial FastAPI backend scaffold
- [x] SQLAlchemy detection model scaffold
- [x] Environment-based database configuration
- [ ] Database migrations and connectivity checks
- [ ] Video upload and validation API
- [ ] YOLO detection and object-tracking pipeline
- [ ] Explainable event/risk scoring and human review workflow
- [ ] Frontend-backend integration
- [ ] Automated tests and deployment

## Safety and responsible use

Detection output can be uncertain and may produce false positives or false negatives. SHADOW should communicate uncertainty, retain appropriate human review, and avoid treating model scores as proof that a person intends harm. Video, identity, and incident data must be handled with access controls, retention limits, and applicable privacy requirements.

## License

MIT License. See [LICENSE](LICENSE).
