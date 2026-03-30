# 🚀 RSL Mini-Hack ‘26: Project Checklist & Workflow
**App Name:** FinTracker AI
**Tech Stack:** Angular 18 (Signals), Firebase (Auth/Firestore/Hosting), Tailwind CSS, DaisyUI

---

## 🕒 Phase 1: Bootstrap & Foundation (0-20 min)
*Goal: Have a live URL and a database connected.*

- [ ] **Initialize Angular:** `ng new fintracker --style=scss --routing --ssr=false`
- [ ] **Install Dependencies:** - `npm install firebase @angular/fire lucide-angular chart.js ng2-charts tailwindcss postcss autoprefixer daisyui`
- [ ] **Firebase Setup:**
  - [ ] Create project in Firebase Console.
  - [ ] Enable **Google Auth**.
  - [ ] Enable **Cloud Firestore** (Test Mode).
  - [ ] Enable **Firebase Hosting**.
- [ ] **Config:** Add `environment.ts` keys and initialize Tailwind/DaisyUI.
- [ ] **First Deploy:** Run `ng build` and `firebase deploy` to secure your live URL early.

---

## 🛠️ Phase 2: Core Functionality (20-50 min)
*Goal: Complete CRUD operations and data security.*

- [ ] **Authentication:** - Implement `AuthService` with Google Sign-in.
  - Protect routes using Angular Functional Guards.
- [ ] **Data Service:** - Create `FinanceService` using Angular **Signals** for reactive updates.
  - Implement `addTransaction`, `getTransactions`, and `deleteTransaction`.
- [ ] **UI Layout:**
  - Create a mobile-responsive Shell (Navbar + Bottom Nav).
  - Add a "Floating Action Button" (FAB) for quick expense entry.
- [ ] **Transaction Form:** - Input for Amount, Category (Dropdown), Date, and Type (Income/Expense).

---

## 📊 Phase 3: Dashboard & Intelligence (50-75 min)
*Goal: Visualizing data and adding "AI-assisted" feel.*

- [ ] **Summary Cards:** - Calculate `totalIncome`, `totalExpenses`, and `balance` using `computed()` signals.
- [ ] **Budget Progress:** - Implement a progress bar showing percentage of monthly budget used.
- [ ] **Charts:** - Add a Pie Chart for Category Distribution (using `ng2-charts`).
- [ ] **AI Insights (The "Hack" Extra):**
  - Add a simple "Smart Tip" component that logic-checks data (e.g., "Warning: You've spent 80% of your Food budget").

---

## 🏁 Phase 4: Final Polish & Submission (75-90 min)
*Goal: Documentation and final push.*

- [ ] **Responsive Audit:** Test on Chrome DevTools (iPhone SE view).
- [ ] **Final Deploy:** `firebase deploy`.
- [ ] **GitHub Sync:** - Ensure all `.md` files (PRD, Spec, Design, Tasks, UIUX, Hackathon-Checklist) are in the root.
- [ ] **Deliverables Check:**
  - [ ] Live App URL (shared in repo/doc).
  - [ ] GitHub Repo link.
  - [ ] AI Workflow Documentation (Prompts & Steps).

---
 
## 🤖 AI Workflow Log (For Deliverable 3)
*Fill this in as you work to save time later!*

| Step | AI Prompt Used | Outcome |
| :--- | :--- | :--- |
| **Setup** | "Generate Angular 18 environment config for Firebase..." | Success |
| **Logic** | "Create an Angular signal-based service for Firestore CRUD..." | Success |
| **UI** | "Tailwind CSS code for a mobile-first finance dashboard..." | Success |
| **Debug** | "Fix: Firestore permission denied error for userId..." | Resolved |

---

## 📋 Requirements Traceability
- [x] Manual Input (UI)
- [x] Categories
- [x] Summary View (Income/Expense/Balance)
- [x] User Identity (Auth)
- [x] Mobile Responsive
- [x] Database Storage
- [x] Dashboard with Charts