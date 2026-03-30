# mini-hack-testing — FinTracker

Hackathon project for **RSL Mini-Hack ’26**: a personal finance web app with Google sign-in, Firestore storage, and Firebase Hosting.

## Live app

After you deploy, add your URL here (Firebase Hosting example: `https://<project-id>.web.app`).

## Repository layout

| Path | Description |
|------|-------------|
| `fintracker/` | Angular 18 application (source, Firebase config, build output target) |
| `*.md` | PRD, spec, design, tasks, branching, checklist (project docs) |
| `AI_WORKFLOW.md` | Deliverable 3 — how AI was used (prompts, steps, links) |

## Quick start

```bash
cd fintracker
npm install
# Add Firebase web config to src/environments/environment.ts and environment.prod.ts
npm start
```

Deploy:

```bash
cd fintracker
npm run deploy
```

See `fintracker/README.md` for detailed Firebase setup.

## Requirements traceability

- Manual income/expense entry, categories, summary, Google identity, responsive UI, Firestore persistence, CRUD, landing-style home (monthly spend, budget %, category split), dashboard charts (pie + trend), optional smart tips — implemented in `fintracker/`.

## Git branches

Follow `branching-guidelines.md` (`feat/`, `chore/`, `docs/`, etc.). Example branches used while building:

- `chore/chore-fintracker-app` — application and tooling
- `docs/docs-hackathon-readme` — root README and AI workflow (optional)

Push all branches you want visible on GitHub:

```bash
git push origin --all
```
