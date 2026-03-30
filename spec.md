# Technical Specification

## 1. Data Models (Firestore)
### Collection: `transactions`
- `id`: string
- `userId`: string (from Auth)
- `type`: 'income' | 'expense'
- `category`: string
- `amount`: number
- `date`: timestamp
- `note`: string

### Collection: `userSettings`
- `userId`: string
- `monthlyBudget`: number
- `currency`: string (default: USD)

## 2. Component Architecture
- `AuthComponent`: Handles login/logout logic.
- `DashboardComponent`: Displays summary statistics and charts.
- `TransactionListComponent`: Table/List view of recent history.
- `TransactionFormComponent`: Modal for adding/editing records.