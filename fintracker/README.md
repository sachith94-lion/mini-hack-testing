# FinTracker (Angular 18 + Firebase)

Personal finance app for **RSL Mini-Hack ’26**: income/expense tracking, categories, budget progress, charts, and Google sign-in with Firestore.

## Prerequisites

- Node 18+
- A [Firebase](https://console.firebase.google.com/) project with **Authentication (Google)** and **Firestore** enabled
- [Firebase CLI](https://firebase.google.com/docs/cli): `npm install -g firebase-tools`

## Setup

1. **Firebase config**  
   Copy your web app config from Project settings into:

   - `src/environments/environment.ts`
   - `src/environments/environment.prod.ts` (same values for production builds)

2. **Authorized domains**  
   In Firebase Console → Authentication → Settings → Authorized domains, add your hosting domain (e.g. `your-app.web.app`).

3. **Firestore rules**  
   Deploy rules from this folder so users only access their own data:

   ```bash
   firebase deploy --only firestore:rules
   ```

4. **CLI project link**  
   ```bash
   cp .firebaserc.example .firebaserc
   # edit .firebaserc with your project id
   firebase login
   firebase use --add
   ```

## Local run

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Production build & deploy (Firebase Hosting)

```bash
npm run build
firebase deploy
```

The hosting root is `dist/fintracker/browser` (Angular application builder output).

## Icons note

The original spec referenced `lucide-angular`. That package’s `LucideAngularModule.pick()` is not compatible with Angular’s AOT static analysis, so the UI uses **`app-icon`** with embedded **Lucide-style** SVG paths instead—same visual language, reliable builds.

## Branching

See `../branching-guidelines.md` in the repo root. Typical prefixes: `feat/`, `fix/`, `chore/`, `docs/`.
