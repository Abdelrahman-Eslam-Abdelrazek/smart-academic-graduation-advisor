# Smart Academic and Graduation Project Advisor

Graduation project of the **Department of Computer Science — Modern Academy for Computer Science and Management Technology in Maadi** (2026–2027).

One role-based web platform that combines three subsystems:

1. **Smart Academic Advisor (SAA)** — academic record, CGPA and categories (A–D), course eligibility, study plans under the department bylaws, grade simulation.
2. **Graduation Project Management & Recommendation (GPIR)** — teams (3–6 members, ≥ 95 earned hours), AI similarity gate (80%), idea recommendation, approvals (Doctor → TA → Admin), time plans, documentation and archiving.
3. **Academic Assistant (Chatbot)** — a grounded, read-only assistant that answers from the platform's own data (courses, prerequisites, previous projects, bylaws, the student's own status).

> **New to the team or to Git?** Read these two files first:
> - 📘 [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) — how we branch, commit, open PRs, merge and pull.
> - 🏗️ [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how the code is organised and how to add a page / endpoint.
> - 🎨 [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — **frontend:** the look, the UI components and the page template for every page.

---

## Tech stack

| Part | Folder | Technology |
|---|---|---|
| Frontend | `frontend/` | React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Axios, Zod |
| Backend | `backend/` | ASP.NET Core Web API (.NET 10), Clean Architecture, EF Core + SQL Server, Identity (JWT + refresh), SignalR, Hangfire |
| AI service | `ai/` | Python, FastAPI, provider-neutral cloud LLM & embeddings adapter |
| Infra | — | Docker Compose & Nginx (later) |

The browser talks **only** to the Web API. Only the Web API talks to the database, the AI service and the University APIs.

---

## Repository structure

```text
smart-academic-graduation-advisor/
├── frontend/                 React SPA
│   └── src/
│       ├── app/              App + router
│       ├── config/           pages registry (all 59 pages), env
│       ├── components/       shared layout & UI
│       ├── features/         pages by area (auth, dashboard, courses, plans, …)
│       ├── services/         API client + one service per backend module
│       ├── lib/validation/   zod validation schemas
│       └── types/            shared types
├── backend/                  ASP.NET Core modular monolith
│   ├── src/
│   │   ├── SmartAcademicAdvisor.Domain/          entities, enums (no dependencies)
│   │   ├── SmartAcademicAdvisor.RulesEngine/     deterministic bylaws & GPA engine
│   │   ├── SmartAcademicAdvisor.Application/     services, DTOs, validators, interfaces
│   │   ├── SmartAcademicAdvisor.Infrastructure/  EF Core, migrations, jobs, external clients
│   │   └── SmartAcademicAdvisor.Api/             controllers (/api/v1), SignalR hubs, middleware
│   ├── tests/SmartAcademicAdvisor.UnitTests/
│   └── SmartAcademicAdvisor.slnx
├── ai/                       FastAPI AI service (app/, tests/)
├── docs/                     SRS v1.1, design, pages guide, task plan, catalogue, guides
└── .github/                  PR template + CI
```

---

## Team & ownership

| Member | Role | Main responsibilities |
|---|---|---|
| **Youssef Taha** | Backend 1 | Solution skeleton, Identity & JWT, platform (notifications, audit, settings, chat), catalog & content, GPIR (teams, proposals, approvals, time plans, archiving), imports & Dummy Data seeding |
| **Mina Adel** | Backend 2 | Rules engine (GPA, categories, eligibility, study plans, simulation), SAA modules, University API adapter & sync jobs, assistant orchestrator, tools & knowledge index |
| **Hossam Ayman** | Frontend 1 | App shell & auth, student academic pages (B1–B8), previous projects (C10), assistant UI (I1–I2), TA & Manager dashboards, admin consoles (F5–F9, F15) |
| **Marwan Mohamed** | Frontend 2 | User chat (A7), student GPIR pages (C1–C9), doctor pages (D1–D7), admin consoles (F1–F4, F10–F14), library pages (G1–G3) |
| **Abdelrahman Islam** | AI Engineer | FastAPI AI service, model benchmark, PII redaction, similarity tests, 100-question assistant evaluation |

**Supervision:** Dr. Ahmed Ibrahim (Supervisor) & Eng. Amina (Teaching Assistant).

Page codes (A1, B3, C6, …) come from `docs/Pages-and-Sections-Guide.docx` and are used in tasks, branch names and commits.

---

## Current status

| Part | Status |
|---|---|
| Frontend | App shell, design system (UI kit + 5 page templates at `/design-system`), login/register with validation, role-based routing and sidebar for all 6 roles. Built pages (mock data): A1, A2, A5, A6, B1–B8. Every other page shows a "Coming soon" placeholder with its owner. **Not connected to the backend yet** — services run in mock mode. |
| Backend | Clean Architecture skeleton, CORS for the frontend, `GET /api/v1/health`. Modules not implemented yet. |
| AI | All contract endpoints working with a deterministic mock provider + tests. Real model not chosen yet. |

---

## Getting started

Prerequisites: **Git**, **Node.js 20+**, **.NET 10 SDK**, **Python 3.11+**, SQL Server (LocalDB or Docker).

### Frontend

```powershell
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Open http://localhost:5173. In mock mode, log in with any 8-digit code (Student) or `doctor`, `ta`, `admin`, `library`, `manager` and any password.
Before a PR: `npm run build` and `npm run lint` must pass.

### Backend

```powershell
cd backend
copy src\SmartAcademicAdvisor.Api\appsettings.Development.example.json src\SmartAcademicAdvisor.Api\appsettings.Development.json
dotnet restore
dotnet build
dotnet run --project src/SmartAcademicAdvisor.Api
```

API on http://localhost:5141 — health check at `/api/v1/health`, OpenAPI at `/openapi/v1.json`.

### AI service

```powershell
cd ai
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Docs at http://localhost:8000/docs. Tests: `pytest`.

---

## How we work (summary)

Full guide: [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md).

1. **Never push to `main`.** `git checkout main` → `git pull` → `git checkout -b feature/<code>-<short-name>`.
2. Small commits: `type(code): message` — e.g. `feat(C1): add team members table`.
3. `git push -u origin <branch>` → open a **Pull Request** to `main` and fill in the template.
4. One review is required: Backend 1 ↔ Backend 2, Frontend 1 ↔ Frontend 2, AI ↔ Backend. CI must be green.
5. **Squash and merge**, delete the branch, and everyone runs `git checkout main` + `git pull`.

Other rules:

- **Contract-first:** OpenAPI (`/api/v1`) is the agreement between backend and frontend; `ai/app/schemas/contract.py` between backend and AI.
- **Mock-first:** the frontend works on mock data until each endpoint is ready (`VITE_USE_MOCKS`).
- **Deterministic bylaws:** all academic rules live in the RulesEngine and come from database configuration — never hard-coded, never decided by AI.
- **No secrets in Git:** use `.env` / `appsettings.Development.json` (git-ignored) and the `.example` files.

---

## Documentation (`docs/`)

| File | What it is |
|---|---|
| `Smart_Academic_and_Graduation_Project_Advisor_SRS_v1.1.docx` | Approved requirements (FR/NFR codes) |
| `Design-Phase-Database-and-Architecture.docx` | Architecture, 64-table ERD, API modules, AI contract |
| `Pages-and-Sections-Guide.docx` | Every page (A1–I2), its sections, route and API |
| `Project-Plan-and-Tasks.docx` | Phases and task IDs per member |
| `Course_Materials_Guide_and_Catalogue_v1.1.docx`, `Computer_Science_Student_Guide_Modern_Academy.docx` | Courses, prerequisites and bylaws |
| `ARCHITECTURE.md` | Code structure and how-to for developers |
| `DESIGN_SYSTEM.md` | Frontend look, UI components, page templates and which template each page uses |
| `GIT_WORKFLOW.md` | Git/GitHub step-by-step for the team |
