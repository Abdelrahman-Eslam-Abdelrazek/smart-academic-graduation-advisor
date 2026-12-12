# Smart Academic and Graduation Project Advisor

An integrated web and AI platform built for the **Department of Computer Science — Modern Academy for Computer Science and Management Technology in Maadi** (2026–2027).

The platform unifies three core subsystems into a single role-based web application:

1. **Smart Academic Advisor (SAA):** Tracks academic records, computes CGPA and dynamic GPA categories (A–D), checks course eligibility, generates personalized study plans under department bylaws, and runs grade simulations.
2. **Graduation Project Management & Recommendation (GPIR):** Manages the complete graduation project lifecycle—from team formation (3–6 members, ≥ 95 earned credit hours) and AI semantic similarity gating (80% threshold) to idea recommendation, multi-step approvals (Doctor → TA → Admin), time plans, documentation submission, and library archiving.
3. **Academic Chatbot (Assistant):** A grounded, read-only hybrid RAG assistant that answers student and staff queries about courses, prerequisite graphs, archived projects, academic bylaws, and personal academic/project status.

---

## System Architecture & Tech Stack

The system follows a **Modular Monolith (Clean Architecture)** design for the core backend, paired with a separate **Python AI microservice** and a **React SPA**.

- **Frontend (`frontend/`):** React, TypeScript, Vite, React Router, TanStack Query, Axios, SignalR Client.
- **Backend (`backend/`):** ASP.NET Core Web API (.NET LTS), Clean Architecture (`Domain`, `Application`, `Infrastructure`, `Api`, `RulesEngine`), EF Core (Code-First, 64 tables), ASP.NET Core Identity (JWT + Refresh Tokens), SignalR (`NotificationHub`, `ChatHub`, `AssistantHub`), Hangfire, Serilog.
- **Database & Storage:** Microsoft SQL Server + local/volume file storage for project documentation and course syllabi.
- **AI Service (`ai/`):** Python FastAPI, provider-neutral cloud LLM & embedding adapter (internal network only, secured via API key).
- **Infrastructure:** Docker Compose & Nginx Reverse Proxy.

---

## Repository Structure

```text
smart-academic-graduation-advisor/
├── backend/                          # ASP.NET Core Modular Monolith (.NET)
│   ├── src/
│   │   ├── SmartAcademicAdvisor.Domain/           # Entities, Enums, BaseEntity (Zero dependencies)
│   │   ├── SmartAcademicAdvisor.RulesEngine/      # Pure C# deterministic bylaws & GPA engine
│   │   ├── SmartAcademicAdvisor.Application/     # Services, DTOs, Validators, Interfaces
│   │   ├── SmartAcademicAdvisor.Infrastructure/ # EF Core DbContext, Migrations, Hangfire, External Clients
│   │   └── SmartAcademicAdvisor.Api/             # REST Controllers (/api/v1), SignalR Hubs, Middleware
│   ├── tests/
│   │   └── SmartAcademicAdvisor.UnitTests/       # xUnit test suites
│   └── SmartAcademicAdvisor.slnx
├── frontend/                         # React + TypeScript SPA
├── ai/                               # Python FastAPI AI Microservice
├── docs/                             # Approved SRS v1.1, ERD & Architecture, Catalogue, Task Plan
├── .gitignore
└── README.md
```

---

## Team & Module Ownership

| Member | Role | Core Responsibilities |
| --- | --- | --- |
| **Youssef Taha** | Backend 1 | Solution skeleton, Identity & JWT, Shared Platform (Notifications, Audit, Settings, Chat), Catalog & Content workflow, GPIR (Teams, Proposals, Approvals, Time Plans, Archiving), Imports & Dummy Data seeding. |
| **Mina Adel** | Backend 2 | Deterministic Rules Engine (GPA, Categories, Eligibility, Study Plans, Simulation), SAA modules, University REST API adapter & sync jobs, Assistant Orchestrator, Tools & Knowledge Index. |
| **Hossam Ayman** | Frontend 1 | App Shell & Auth flows, Student Academic Pages (`B1–B8`), Previous Projects (`C10`), Assistant UI (`I1–I2`), TA & Manager dashboards, Academic Admin consoles (`F5–F9`, `F15`). |
| **Marwan Mohamed** | Frontend 2 | User Chat (`A7`), Student GPIR Pages (`C1–C9`), Doctor dashboards (`D1–D7`), Admin consoles (`F1–F4`, `F10–F14`), Library dashboards (`G1–G3`). |
| **Abdelrahman Islam** | AI Engineer | FastAPI AI service (`/embed`, `/similarity`, `/recommend`, `/chat/understand`, `/chat/answer`, `/search`, `/course-content/draft`), model benchmarking, PII redaction, and 100-question evaluation suite. |

**Academic Supervision:** Dr. Ahmed Ibrahim (Supervisor) & Eng. Amina (Teaching Assistant).

---

## Development Workflow & Rules

- **Contract-First:** The OpenAPI specification (`/api/v1`) and the AI JSON contract are the official agreements between teams. Frontend generates its TypeScript client directly from OpenAPI.
- **Mock-First:** Frontend and Backend develop in parallel against OpenAPI mocks and the AI mock service from Phase 0.
- **Branching Strategy:** Never push directly to `main`. Create a feature branch per task using its Task ID.

```bash
git checkout -b feature/<TASK-ID>-<short-description>

# Example:
git checkout -b feature/YB-05-core-middleware
```

- **Code Reviews:** Every Pull Request requires at least one peer review (Backend 1 ↔ Backend 2, Frontend 1 ↔ Frontend 2).
- **Security & Secrets:** Never commit connection strings, JWT keys, University API credentials, or Cloud AI keys. Use `appsettings.Development.json` (git-ignored) or environment variables.
- **Deterministic Bylaws:** All academic rules (credit limits, grading scale, retake caps, 95-hour team eligibility) are enforced strictly in `SmartAcademicAdvisor.RulesEngine` and read from database configuration—never hardcoded or overridden by AI.

---

## Getting Started (Backend)

### Prerequisites

- .NET SDK (LTS)
- SQL Server (LocalDB or Docker)
- Python 3.11+ & Node.js 20+ (for AI and Frontend services)

### Build & Run Backend

```bash
cd backend
dotnet restore
dotnet build
dotnet run --project src/SmartAcademicAdvisor.Api
```

---

## Documentation

All approved project baselines are located in the `docs/` directory:

- `Smart_Academic_and_Graduation_Project_Advisor_SRS_v1.1.docx`
- `Design-Phase-Database-and-Architecture.docx`
- `Course_Materials_Guide_and_Catalogue_v1.1.docx`
- `Pages-and-Sections-Guide.docx`
- `Project-Plan-and-Tasks.docx`
