# Git Branching Guidelines

To ensure a smooth workflow during the 90-minute sprint and beyond, we follow a simplified **GitFlow** model.

## 1. Branch Naming Convention

All branch names should be lowercase and use hyphens (`-`) as separators. Use the following prefixes:

| Prefix | Purpose | Example |
| :--- | :--- | :--- |
| `feat/` | New features or UI components | `feat/dashboard-charts` |
| `fix/` | Bug fixes | `fix/auth-redirect-loop` |
| `docs/` | Documentation changes | `docs/update-readme` |
| `refactor/` | Code changes that neither fix bugs nor add features | `refactor/finance-service-signals` |
| `chore/` | Maintenance (dependencies, config, builds) | `chore/install-lucide-icons` |

## 2. Workflow Rules

1. **Main Branch (`main`):** This is the production branch. It must always be deployable.
2. **Feature Development:**
   - Create a branch from `main`.
   - Work on the specific task (keep it atomic).
   - Merge back to `main` via Pull Request (or direct merge for this solo hackathon).
3. **Delete After Merge:** Once a branch is merged into `main`, delete it locally and on GitHub to keep the repository clean.

## 3. Quick Command Reference
```bash
# Create and switch to a new feature branch
git checkout -b feat/add-transaction-modal

# Switch back to main
git checkout main

# Merge feature into main
git merge feat/add-transaction-modal