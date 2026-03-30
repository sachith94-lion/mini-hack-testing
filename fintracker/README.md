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

3. **Firestore rules (required — fixes “Missing or insufficient permissions”)**

   The app only works if Firestore allows signed-in users to read/write **their own** `transactions` and `userSettings` documents.

   **Option A — Firebase Console (fastest)**  
   1. Open [Firebase Console](https://console.firebase.google.com/) → your project.  
   2. **Build → Firestore Database → Rules** tab.  
   3. Replace the editor contents with the rules from this repo’s `firestore.rules` file (same folder as `firebase.json`).  
   4. Click **Publish**.

   **Option B — CLI** (from the `fintracker/` folder, after `firebase login`):

   ```bash
   firebase deploy --only firestore:rules
   ```

   If you skip this step, the default rules often **deny all** reads/writes, so Settings save and transaction CRUD will fail.

4. **CLI project**  
   This repo includes `.firebaserc` with `"default": "mini-hack-testing"`. If your Firebase **project id** is different, edit `.firebaserc` or run `firebase use --add`.

## Local run

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Production build & deploy (Firebase Hosting)

**Before the first deploy**

1. Put the same Firebase web config in `src/environments/environment.prod.ts` as in `environment.ts` (production builds use it).
2. **Authentication → Settings → Authorized domains:** add your hosting domain after deploy, e.g. `mini-hack-testing.web.app` and `mini-hack-testing.firebaseapp.com` (often added automatically).

**Deploy (hosting + rules in one go)**

```bash
cd fintracker
npm run deploy
```

**Hosting only** (after a successful `npm run build`):

```bash
npm run deploy:hosting
```

The CLI uploads `dist/fintracker/browser` (see `firebase.json` → `hosting.public`). SPA routing is handled by the rewrite to `index.html`.

If `npx firebase-tools` errors with **permission denied** on `~/.config/configstore`, fix ownership (see troubleshooting in the repo root README) or run deploy from a machine where the CLI can write config.

After deploy, the console prints your **Hosting URL** (e.g. `https://<project-id>.web.app`).

## Icons note

The original spec referenced `lucide-angular`. That package’s `LucideAngularModule.pick()` is not compatible with Angular’s AOT static analysis, so the UI uses **`app-icon`** with embedded **Lucide-style** SVG paths instead—same visual language, reliable builds.

## Branching

See `../branching-guidelines.md` in the repo root. Typical prefixes: `feat/`, `fix/`, `chore/`, `docs/`.
