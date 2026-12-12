# How We Work on GitHub (Team Guide)

Simple rules for the 5 of us. Read it once, then follow the **daily routine** every time.
You can paste this file into any AI assistant and ask: *"Following this guide, what exact commands do I run to …?"*

---

## The one big rule

**Nobody pushes directly to `main`.**
`main` is the version that always works. You work on your **own branch**, then open a **Pull Request (PR)**,
someone reviews it, and only then it is **merged** into `main`.

```text
main ──●───────────────●──────────●──   (always working)
        \             /          /
         ●──●──●─────┘          /       feature/B1-dashboard-api   (Hossam)
          \                    /
           ●──●──●────────────┘         feature/YB-05-auth-jwt     (Youssef)
```

---

## Who works where

Each person works mainly inside their own folder. Touching another person's folder = tell them first.

| Person | Folder | Review partner |
|---|---|---|
| Youssef, Mina (Backend) | `backend/` | each other |
| Hossam, Marwan (Frontend) | `frontend/` | each other |
| Abdelrahman (AI) | `ai/` | any backend member (they call the AI service) |

---

## One-time setup (first day only)

1. Install **Git** and sign in to **GitHub**. Ask Abdelrahman to add you as a collaborator on the repo.
2. Tell Git who you are (use the email of your GitHub account):
   - `git config --global user.name "Your Name"`
   - `git config --global user.email "you@example.com"`
3. Download the project (clone):
   - `git clone https://github.com/Abdelrahman-Eslam-Abdelrazek/smart-academic-graduation-advisor.git`
4. Open the folder in VS Code and follow the "Run" section of the main `README.md` for your part.

---

## The daily routine (every task)

### 1. Get the latest `main` before you start

Always start from a fresh `main`, so you don't build on old code.

- `git checkout main`
- `git pull`

### 2. Create a branch for your task

One task = one branch. Name it with the type, the task/page code, and a short description:

| Type | When | Example |
|---|---|---|
| `feature/` | new page, endpoint or feature | `feature/C1-my-team-page` |
| `fix/` | fixing a bug | `fix/B3-eligibility-filter` |
| `docs/` | documentation only | `docs/update-readme` |
| `chore/` | setup, config, packages | `chore/add-signalr-client` |

- `git checkout -b feature/C1-my-team-page`

### 3. Work and save (commit) often

A commit is a save point. Make small commits with a clear message.

- `git status` → see what changed
- `git add .` → choose all changes for the commit
- `git commit -m "feat(C1): add team members table"`

**Commit message format:** `type(code): what you did`
Examples: `feat(B7): add scenario comparison`, `fix(auth): refresh token loop`, `docs: add API notes`.

### 4. Push your branch to GitHub

- First time for this branch: `git push -u origin feature/C1-my-team-page`
- After that, just: `git push`

### 5. Open a Pull Request (PR)

1. Go to the repo on GitHub → you will see **"Compare & pull request"** → click it.
2. **Base:** `main` ← **Compare:** your branch.
3. Fill in the PR template (what you did, how to test, screenshots for UI).
4. Add your **review partner** as reviewer (see the table above).

### 6. Review and merge

- The reviewer reads the code, tests it, and either **approves** or asks for changes.
- Asked for changes? Fix them on the **same branch**, commit, `git push` — the PR updates by itself.
- When approved and the checks are green ✅ → click **"Squash and merge"** → then **"Delete branch"**.

### 7. After ANY merge: everyone updates (pull)

When someone's PR is merged, `main` changed. Update yourself:

- `git checkout main`
- `git pull`

If you are still working on your own branch, bring the new `main` into it:

- `git checkout feature/your-branch`
- `git merge main`

---

## When something goes wrong

**"Merge conflict"** — two people changed the same lines.
1. Open the conflicted files in VS Code. You will see `<<<<<<<`, `=======`, `>>>>>>>` markers.
2. Keep the right code (VS Code has buttons: *Accept Current / Incoming / Both*). Remove the markers.
3. `git add .` → `git commit -m "merge main into my branch"` → `git push`.
4. Not sure? **Stop and ask the person** who wrote the other change. Never delete someone's code blindly.

**"I made changes on `main` by mistake"** (not committed yet):
- `git checkout -b feature/my-task` → your changes move to the new branch. Continue normally.

**"Push rejected"** — GitHub has newer commits on your branch:
- `git pull` then `git push` again.

**Never do these** without asking the team first:
`git push --force`, `git reset --hard`, deleting someone else's branch, committing secrets.

---

## Things that must NEVER be committed

- Passwords, API keys, connection strings, JWT keys → use `.env` / `appsettings.Development.json` (they are git-ignored).
  Each part has an example file you copy: `frontend/.env.example`, `ai/.env.example`,
  `backend/src/SmartAcademicAdvisor.Api/appsettings.Development.example.json`.
- `node_modules/`, `bin/`, `obj/`, `.venv/`, `dist/` (already ignored).
- Big files (videos, zip files, datasets). Ask first.

---

## Cheat sheet

| I want to… | Command |
|---|---|
| see what changed | `git status` |
| get latest `main` | `git checkout main` then `git pull` |
| start a task | `git checkout -b feature/CODE-short-name` |
| save my work | `git add .` then `git commit -m "type(code): message"` |
| upload my branch | `git push` (first time: `git push -u origin <branch>`) |
| update my branch with `main` | `git checkout <branch>` then `git merge main` |
| see all branches | `git branch -a` |
| switch branch | `git checkout <branch>` |

---

## Asking an AI for help (copy this prompt)

> I am working on our team repo. Our rules: never push to main, one branch per task named
> `feature/<code>-<short-name>`, commit messages `type(code): message`, open a Pull Request to `main`,
> reviewer approves, then squash and merge, and everyone pulls `main` after each merge.
> My situation: **<describe what you want to do or paste the error>**.
> Give me the exact git commands step by step and explain each one in one line.
