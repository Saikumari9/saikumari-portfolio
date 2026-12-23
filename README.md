# Saikumari Pilli — 3D Full-Stack Software Engineer Portfolio

A production-quality, cyberpunk-inspired 3D full-stack developer portfolio built for **Saikumari Pilli** (Software Engineer | Python Backend Developer | REST API Engineer).

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Drei, Framer Motion, GSAP, Lucide React
- **Backend:** Python, Flask, SQLAlchemy, Flask-Migrate, Flask-JWT-Extended, Flask-Limiter, Marshmallow, Gunicorn
- **Database:** PostgreSQL (production via Docker / `DATABASE_URL`) with SQLite fallback for quick local development
- **Infrastructure:** Docker, Docker Compose, Nginx reverse proxy

## Project Structure

```text
├── frontend/                  # React + Vite + Three.js application
│   └── src/
│       ├── components/three/  # Interactive 3D sphere, particle network & floating nodes
│       ├── components/sections/# Hero, About, Skills, Experience, Projects, Achievements, Education, Contact
│       ├── pages/             # Public portfolio, Admin Login, Admin Dashboard
│       ├── services/          # Typed API client
│       └── context/           # JWT auth state management
├── backend/                   # Modular Flask REST API
│   ├── app/
│   │   ├── models/            # Admin, Profile, Project, Skill, Experience, Contact, Achievement, Education
│   │   ├── routes/            # auth, portfolio, projects, contact, admin blueprints
│   │   ├── schemas/           # Marshmallow validation schemas
│   │   ├── services/          # Auth, portfolio aggregation, SMTP email, idempotent DB seeding
│   │   └── utils/             # Validators, JWT admin decorator, security headers
│   ├── tests/                 # Pytest suite (auth, portfolio, contact, admin CRUD)
│   ├── .env.example
│   └── run.py
└── docker-compose.yml         # PostgreSQL + Flask API + Nginx frontend
```

## Quick Start (Docker Compose — Recommended)

```bash
docker compose up --build -d
```

- **Portfolio:** `http://localhost:8080`
- **Admin Dashboard:** `http://localhost:8080/admin`
- **Backend API:** `http://localhost:5000/api/health`

Set strong `SECRET_KEY`, `JWT_SECRET_KEY`, and `ADMIN_PASSWORD` values before deploying publicly.

## Local Development

### 1. Backend (Flask API)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Edit .env with your PostgreSQL DATABASE_URL (or leave unset for local SQLite dev DB)
python run.py
```

Run backend tests:

```powershell
cd backend
pytest
```

### 2. Frontend (React + Vite)

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests automatically to `http://127.0.0.1:5000`.

## Updating Your Photo, Resume & Social Links

You can update your profile picture, resume PDF, LinkedIn URL, GitHub URL, projects, skills, and experience **at any time without editing code**:

1. Navigate to `/admin` and sign in with your configured admin credentials (defaults in `.env.example`: `admin` / `ChangeMe@2026!` — **change immediately in production**).
2. Open **Profile & Photo** in the sidebar.
3. Upload your photo (`PNG/JPG/WebP`) or paste an image URL, upload your resume (`PDF`), and fill in your LinkedIn and GitHub URLs.
4. Click **Save Profile Changes**. The glowing monogram placeholder in the About section automatically switches to your portrait photo!

## Key REST API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/health` | Public | API health check |
| GET | `/api/portfolio` | Public | Full portfolio payload |
| GET | `/api/projects` | Public | Paginated projects list |
| GET | `/api/skills` | Public | Grouped skills list |
| GET | `/api/experience` | Public | Career timeline |
| POST | `/api/contact` | Public (rate-limited) | Validate & save contact message |
| POST | `/api/auth/login` | Public (rate-limited) | Admin JWT login |
| GET | `/api/admin/overview` | Admin JWT | Dashboard stats & recent messages |
| GET | `/api/admin/messages` | Admin JWT | Paginated contact messages |
| PATCH | `/api/admin/messages/:id/read` | Admin JWT | Mark message read/unread |
| DELETE | `/api/admin/messages/:id` | Admin JWT | Delete message |
| POST/PUT/DELETE | `/api/admin/projects` | Admin JWT | Project CRUD |
| POST/PUT/DELETE | `/api/admin/skills` | Admin JWT | Skill CRUD |
| POST/PUT/DELETE | `/api/admin/experience` | Admin JWT | Experience CRUD |
| PUT | `/api/admin/profile` | Admin JWT | Update profile & links |
| POST | `/api/admin/upload-media` | Admin JWT | Upload profile photo or resume PDF |
