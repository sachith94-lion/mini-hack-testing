# AI workflow (Deliverable 3 — RSL Mini-Hack ’26)

This documents how AI (Cursor / Claude) was used to build FinTracker.

## Prompts (examples)

1. **Bootstrap** — “Implement the FinTracker app from the repo’s PRD/spec markdown files: Angular 18, Firebase Auth + Firestore, Tailwind + DaisyUI, mobile bottom nav, CRUD transactions, dashboard charts, deploy to Firebase Hosting.”

2. **Constraints** — “Create git branches following `branching-guidelines.md` and conventional commits from `commit-message-guidline.md`.”

3. **Debugging** — When `lucide-angular`’s `LucideAngularModule.pick()` failed AOT compilation, the assistant replaced it with a small `app-icon` component using inline Lucide-style SVG strings and `DomSanitizer`, preserving the design intent.

## Steps taken with AI tools

1. Read `prd.md`, `spec.md`, `design.md`, `requirements.md`, `UIUX.md`, `tasks.md`, and hackathon checklist to align scope.
2. Scaffold Angular 18 in `fintracker/` with routing, SCSS, Tailwind, DaisyUI, Chart.js, and `@angular/fire`.
3. Implement `AuthService` (Google), `FinanceService` (Firestore signals, CRUD), route guards, shell with bottom navigation, login, home (summary + budget + charts + tips), history, settings, and transaction modal form.
4. Add Firestore security rules, `firebase.json`, and deployment instructions.
5. Resolve dependency and build issues (AngularFire version pin, `ng2-charts` vs Chart.js, Lucide AOT issue).
6. Prepare git branches and merge strategy per team guidelines.

## Screenshots / artifacts

- Use your own screenshots from Firebase Console (Auth, Firestore rules) and the live app after deployment.
- Build log: `ng build --configuration=production` should complete with output under `fintracker/dist/fintracker/browser`.

## Links

- Repository: add your GitHub URL after push.
- Live app: add your `https://*.web.app` URL after `firebase deploy`.
- Firebase: [https://console.firebase.google.com/](https://console.firebase.google.com/)

## Other notes

- **Login for judges:** Google Sign-In — use a test Google account or your own; data is per-user in Firestore.
- **Free hosting:** Firebase Hosting free tier is sufficient for this demo.
