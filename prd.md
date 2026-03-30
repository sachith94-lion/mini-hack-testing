# Product Requirements Document - FinTracker (Angular/Firebase)

## 1. Overview
A lightweight, mobile-responsive personal finance application built in 90 minutes. 
- **Goal:** Allow users to log expenses/income and see real-time budget impact.
- **Success Metric:** Deployment to a live URL with functioning Auth and Database.

## 2. Features (v1)
- **Authentication:** Google Sign-In via Firebase Auth.
- **Transactions:** CRUD operations for Income and Expenses.
- **Categorization:** Pre-defined groups (Food, Transport, Bills, etc.).
- **Dashboard:** - Total Balance, Monthly Income, Monthly Expense cards.
    - Visual Budget Progress Bar (turns red at 100%).
    - Category breakdown (Pie Chart).
- **Mobile First:** Optimized for Safari/Chrome on iOS/Android.

## 3. Tech Stack
- **Frontend:** Angular 18 (Signals, Standalone Components).
- **Backend/DB:** Firebase Firestore.
- **Auth:** Firebase Authentication (Google).
- **Hosting:** Firebase Hosting.
- **Styling:** Tailwind CSS + DaisyUI (for rapid UI components).