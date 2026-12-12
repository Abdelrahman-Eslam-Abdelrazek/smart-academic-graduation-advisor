# Frontend Design System

**Problem it solves:** every page was styled by hand (about 20 slightly different hex colours, and hand-written cards, tables
and badges), so there was no clear way to build the next page. Now there is **one look, one set of components, and a
template for every type of page**.

> 👀 **See it live:** run the frontend (`npm run dev`), log in (mock mode), click **Design System (dev)** at the bottom of
> the sidebar, or open http://localhost:5173/design-system.

---

## 1. The 3 rules

1. **Start from a template.** Every remaining page is one of 5 types (table below). Copy that template file and change the content.
2. **Use the components** from `@/components/ui`. Don't write your own card, table, badge, button or alert.
3. **Use the token colours** (`bg-brand-800`, `bg-card`, `text-ink-muted`, …). Never write hex values like `bg-[#08172c]`.

---

## 2. Page templates

Templates live in `frontend/src/features/design-system/templates/`. Each "Coming soon" page in the app also has a button
that opens its template.

| Template | Live demo | Looks like | Use it for |
|---|---|---|---|
| **Dashboard** | `/design-system/templates/dashboard` | header → banner → 4 stat cards → 2 cards with short lists | D1, E1, F1, G1, H1 |
| **List** | `/design-system/templates/list` | header + main button → card with search, filter chips, table → row opens detail | C2, C3, C5, C10, D5, D6, D7, F3, F4, F5, F6, F8, F12, F13, G3, H2, H3 |
| **Detail / workspace** | `/design-system/templates/detail` | main column (info, tables) + side column (timeline, shortcuts) | C1, C7, C10 detail, D5 detail |
| **Review queue** | `/design-system/templates/review` | queue on the left, selected item + Approve/Reject on the right; Reject needs a comment | D2, D3, D4, E2, E3, F2, G2 |
| **Form** | `/design-system/templates/form` | blocking alert if not allowed → form card → buttons bottom-right | A3, A4, C6, C8, C9, D6 (add/edit), F4 (create user), F7, F9, F10 |
| *Custom* | build from components | — | A7 Chat, C4 Recommend, F11 University, F14 Reports, F15 Knowledge, I1 Assistant |

The B pages (B1–B8) that Hossam already built are the reference for the academic area. They still use the old hand-written
classes. Move them to the components when you next touch them; you don't need to rewrite them now.

---

## 3. Page skeleton (every signed-in page)

```tsx
import { Button, Card, CardHeader, PageBody, PageHeader } from '@/components/ui';

export function MyTeamPage() {
  return (
    <>
      <PageHeader code="C1" section="Project" title="My Team" actions={<Button>Create team</Button>} />
      <PageBody>
        <Card>
          <CardHeader title="Members" />
          {/* content */}
        </Card>
      </PageBody>
    </>
  );
}
```

The sidebar and the "Ask Advisor AI" button come from the layout. **Never add them inside a page.**

Layout grid: use `grid grid-cols-1 xl:grid-cols-12 gap-6`. Main content goes in `xl:col-span-8` and the side column in
`xl:col-span-4`. Stat cards go in `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4`.

---

## 4. Components (`@/components/ui`)

| Component | Use it for |
|---|---|
| `PageHeader`, `PageBody` | top bar (breadcrumb with page code, title, actions) and the content area |
| `Card`, `CardHeader` | every content block. `tone` only when the block itself has a status (e.g. failed courses = `danger`) |
| `StatCard` | numbers on dashboards |
| `DataTable` | every table. Pass `isLoading`, `error`, `onRetry` from `useQuery`. It shows Loading / Error / Empty for you |
| `StatusBadge` / `Badge` | statuses. `StatusBadge status="Approved"` picks the colour from one central list in `Badge.tsx` |
| `Button` | `primary` (main action, one per area) · `secondary` · `accent` · `danger` (reject/delete) · `ghost` |
| `Alert` | banners: AI down, data outdated, not eligible, "recommendation only" notes |
| `FilterChips` | All / Pending / Approved filters and simple tabs |
| `Timeline` | approval chains and status history |
| `Modal` | confirmations and short forms (reject with comment, dissolve team, invite) |
| `TextField`, `SelectField`, `TextAreaField` | form inputs with label + error under the field |
| `ProgressBar` | progress that shows the numbers as text |
| `LoadingState`, `EmptyState`, `ErrorState` | the 3 required states, when not using `DataTable` |

Need something that isn't here (e.g. a file upload box or a chat bubble)? Build it once in `components/ui/`, add it to
`index.ts` and to the `/design-system` page, then use it. Don't build it inside a page.

---

## 5. Tokens (defined in `frontend/src/index.css`)

| Token class | Use |
|---|---|
| `brand-900` | sidebar |
| `brand-800` / `brand-700` | primary button / its hover |
| `accent-500` | active sidebar item, highlights |
| `canvas` | app background |
| `surface` | page header |
| `card` | default card |
| `card-success` / `card-warning` / `card-danger` / `card-info` | status cards |
| `ink` / `ink-muted` / `ink-subtle` | main text / secondary text / hints |

Status colours are always: **green = success** (passed, approved, eligible) · **amber = warning** (pending, at risk) ·
**red = danger** (failed, rejected, blocked) · **blue = info** (in progress) · **grey = neutral** (draft, not started).

Typography: page title `text-xl font-bold` · card title `text-sm font-bold` · body and tables `text-xs` · hints
`text-[11px] text-ink-subtle` · numbers `text-2xl font-bold`.
Shape: cards `rounded-xl`, buttons/inputs `rounded-lg`/`rounded-xl`, badges `rounded-full`.

---

## 6. Rules from the SRS that affect design

- Status is shown as **text**, never by colour alone (WCAG 2.1 AA). That's why every badge has a word.
- Every list has **Loading, Empty and Error** states.
- Academic data shows its **source** (API / Manual / Dummy) and the last sync time.
- The UI language is English. Arabic text must still display correctly.
- Pages must work on phone, tablet and desktop (the grid classes above handle this) and with the keyboard.
- Plans, eligibility and recommendations carry a note that they are **recommendations only**.

---

## 7. Checklist before opening a PR for a page

- [ ] Started from the right template; uses `PageHeader` + `PageBody`
- [ ] Only `@/components/ui` components and token colours (search your file for `[#`: it should find nothing)
- [ ] Loading, Empty and Error states work
- [ ] Every status is a `StatusBadge` / `Badge` with text
- [ ] Looks right at phone width (browser dev tools → 375px) and on desktop
- [ ] Page registered in `src/app/router.tsx` → `IMPLEMENTED_PAGES`
