# Frontend (React + TypeScript + Vite)

Owners: **Hossam** & **Marwan**. Structure and how-tos: [`../docs/ARCHITECTURE.md`](../docs/ARCHITECTURE.md#3-frontend-frontend).

```powershell
npm install
copy .env.example .env.local
npm run dev        # http://localhost:5173
npm run build      # type-check + production build (must pass before a PR)
npm run lint
```

Mock mode (`VITE_USE_MOCKS=true`): log in with any 8-digit code (Student) or `doctor`, `ta`, `admin`, `library`, `manager`.

Design: read [`../docs/DESIGN_SYSTEM.md`](../docs/DESIGN_SYSTEM.md) and open `/design-system` in the running app.

Where things go:

- New page → `src/features/<area>/<Name>Page.tsx`, then add it to `IMPLEMENTED_PAGES` in `src/app/router.tsx`.
  Routes and sidebar links come from `src/config/pages.ts`.
- Backend calls → only through `src/services/*` (never `axios`/`fetch` inside a page).
- Form rules → `src/lib/validation/*` (zod).
- Shared UI → `src/components/ui/` (import from `@/components/ui`).
