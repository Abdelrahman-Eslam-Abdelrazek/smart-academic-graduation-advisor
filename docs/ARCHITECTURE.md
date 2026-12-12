# Architecture & Project Structure

Short technical map of the repo. The full design (64 tables, ERD, flows) is in
`docs/Design-Phase-Database-and-Architecture.docx`; every page and its sections is in `docs/Pages-and-Sections-Guide.docx`.

---

## 1. The big picture

```text
 Browser (React SPA)
        │  HTTPS, JSON, JWT            ← the browser talks ONLY to the Web API
        ▼
 ASP.NET Core Web API  (/api/v1, SignalR hubs)
        │            │              │
        ▼            ▼              ▼
   SQL Server    AI Service     University APIs
   (EF Core)     (FastAPI,      (read-only; Dummy Data
                 X-API-Key)      until they are ready)
                     │
                     ▼
               Cloud LLM / embeddings
```

Rules that never change:

1. **React → Web API only.** The frontend never calls the AI service, the database or the University APIs.
2. **The rules engine decides.** GPA, categories, credit limits, eligibility and plans are deterministic C# in
   `SmartAcademicAdvisor.RulesEngine`. The AI can rank and explain; it never overrides a rule.
3. **Contracts first.** Backend ↔ Frontend = the OpenAPI document (`/openapi/v1.json`).
   Backend ↔ AI = `ai/app/schemas/contract.py`. Change a contract only after telling the other side.
4. **No secrets in Git.** Use the `.example` files (see the main README).

---

## 2. Repository layout

```text
smart-academic-graduation-advisor/
├── frontend/   React + TypeScript + Vite + Tailwind      (Hossam, Marwan)
├── backend/    ASP.NET Core, Clean Architecture          (Youssef, Mina)
├── ai/         Python FastAPI AI service                 (Abdelrahman)
├── docs/       SRS, design, pages guide, task plan, this file, Git guide
└── .github/    PR template + CI checks that run on every Pull Request
```

---

## 3. Frontend (`frontend/`)

```text
frontend/src/
├── app/
│   ├── App.tsx            providers: TanStack Query, Auth, Router
│   └── router.tsx         all routes; IMPLEMENTED_PAGES maps a page code to its component
├── config/
│   ├── pages.ts           ★ registry of ALL 59 pages (code, title, path, roles, owner) + sidebar per role
│   └── env.ts             reads VITE_* variables
├── components/            shared UI only (no business logic)
│   ├── ui/                ★ UI kit: Button, Card, DataTable, StatusBadge, PageHeader, … (see DESIGN_SYSTEM.md)
│   ├── layout/            AppLayout (sidebar + assistant button), Sidebar
│   ├── routing/           ProtectedRoute (login + role guard)
│   └── common/            TextField, ComingSoonPage, …
├── features/              one folder per area; each page lives with its own files
│   └── courses/
│       ├── CoursesPage.tsx      the page (UI + state)
│       ├── Courses.types.ts     TypeScript types for this page
│       └── Courses.mock.ts      temporary mock data (deleted when the API is connected)
├── services/              ★ the only place that calls the backend
│   ├── api/client.ts      axios instance: JWT header, refresh on 401, errors → ProblemDetails
│   ├── api/endpoints.ts   every /api/v1 route in one place
│   ├── auth.service.ts    example service (mock + real branch)
│   └── academic.service.ts
├── lib/validation/        ★ zod schemas: same rules as the backend validators
│   ├── common.ts          collegeCode (8 digits), egyptianPhone (11), password, whatsAppLink
│   ├── auth.schemas.ts    login, register, forgot/reset password
│   └── profile.schemas.ts
└── types/common.ts        Role, DataSource, Specialization, PagedResult, ProblemDetails, CurrentUser
```

### How to build a new page

0. Read [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) and copy the matching template from `features/design-system/templates/`.
1. Find its code in `config/pages.ts` (e.g. `C1 My Team`). The route and sidebar link already exist and show "Coming soon".
2. Create `features/<area>/<Name>Page.tsx` (+ `.types.ts`, `.mock.ts` if needed). Render **only the page content** —
   the sidebar and the assistant button come from `AppLayout`.
3. Register it in `app/router.tsx` → `IMPLEMENTED_PAGES` (one lazy import + one line).
4. Every list needs the 3 states: **Loading, Empty, Error**. Status is shown as text, not only colour.

### How to connect a page to the backend

1. Add the route to `services/api/endpoints.ts`.
2. Add a function in a service file (copy `academic.service.ts`): mock branch + `api.get/post(...)` branch.
3. In the page, replace the mock import with TanStack Query:
   `useQuery({ queryKey: ['academic', 'summary'], queryFn: academicService.getSummary })`
   (`useMutation` for POST/PUT).
4. Set `VITE_USE_MOCKS=false` in `frontend/.env.local` to test against the real API, then delete the `.mock.ts` file.

### Forms & validation

Validate with the zod schemas in `lib/validation` (`schema.safeParse(form)` → `fieldErrors(error)`), show the message
under the field with `TextField`'s `error` prop, and show backend `ProblemDetails.errors` the same way.
The backend (FluentValidation) is the real check; the frontend schemas only give fast feedback, so keep both in sync.

---

## 4. Backend (`backend/`)

Clean Architecture, modular monolith (design decision D1):

```text
backend/src/
├── SmartAcademicAdvisor.Domain/          entities, enums — no dependencies
├── SmartAcademicAdvisor.RulesEngine/     pure C# rules (GPA, categories, eligibility, plans, simulation) — unit-tested
├── SmartAcademicAdvisor.Application/     services, DTOs, FluentValidation validators, interfaces, per module:
│   └── Modules/ Advisor, Assistant, Catalog, IdentityPlatform, Imports, Projects, UniversityIntegration
├── SmartAcademicAdvisor.Infrastructure/  EF Core (DbContext, migrations, seeders), AI client, University API, email, files, Hangfire jobs
└── SmartAcademicAdvisor.Api/             controllers (/api/v1), SignalR hubs, middleware (ProblemDetails, audit, rate limit)
```

Dependency direction: `Api → Application → Domain/RulesEngine`, `Infrastructure → Application`. Never the other way.

Conventions: routes under `/api/v1`, JWT bearer, paging with `page` & `pageSize`, errors as ProblemDetails
(with field `errors` for validation), `GET /api/v1/health` for liveness. Local secrets go in
`appsettings.Development.json` (copy `appsettings.Development.example.json`).

---

## 5. AI service (`ai/`)

See [`ai/README.md`](../ai/README.md). Endpoints: `/health`, `/embed`, `/similarity`, `/recommend`,
`/chat/understand`, `/chat/answer`, `/search`, `/course-content/draft`. Runs with a deterministic mock provider until the
cloud model is chosen, so the backend can integrate on day one.

---

## 6. Local ports

| Service | URL |
|---|---|
| Frontend (Vite) | http://localhost:5173 — proxies `/api` and `/hubs` to the backend |
| Backend API | http://localhost:5141 (OpenAPI: `/openapi/v1.json`) |
| AI service | http://localhost:8000 (docs: `/docs`) |
