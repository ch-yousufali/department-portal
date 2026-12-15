# CHEP Department Portal

Web-based PWA for the Centre for High Energy Physics, Punjab University — replacing WhatsApp for department announcements, events, and faculty directory.

## Stack

- **Frontend:** React 19, Vite, TailwindCSS, PWA
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL
- **Auth:** JWT (access + refresh), bcrypt

## Quick Start

### Prerequisites

- Node.js 20+
- Python 3.11+
- No database install needed for local dev (uses SQLite by default)

### Backend (terminal 1)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # SQLite is pre-configured
python -m app.seed                 # Load sample students + admin accounts
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### Frontend (terminal 2)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev                        # NOT uvicorn — that's the backend command
```

App: http://localhost:5173

> **Important:** Run backend and frontend in **separate terminals**.  
> `uvicorn` = backend only (from `backend/` folder).  
> `npm run dev` = frontend only (from `frontend/` folder).

### Default admin (after seed)

| Email | Password |
|---|---|
| b62125458@gmail.com | `ChangeMe123!` |
| shahzadfatima030@gmail.com | `ChangeMe123!` |

Change passwords immediately after first login.

## Project Structure

```
CHEP-Portal/
├── docs/PRD.md          Full product requirements
├── backend/             FastAPI API
│   └── app/
│       ├── models/      SQLAlchemy models
│       ├── routers/     API endpoints
│       ├── schemas/     Pydantic schemas
│       └── services/    Email, push, auth
└── frontend/            React PWA
    └── src/
        ├── pages/       Route pages
        ├── components/  UI components
        └── lib/         API client, auth
```

## Deployment

- Frontend → Vercel (`VITE_API_URL` env var)
- Backend → Railway or Render (`DATABASE_URL`, `JWT_SECRET`, SMTP, VAPID keys)
- Database → Supabase PostgreSQL

## License

Internal use — CHEP, University of the Punjab.

---

If you like this project, leave a star and [follow me on GitHub](https://github.com/ch-yousufali).
