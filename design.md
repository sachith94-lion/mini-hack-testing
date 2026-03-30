# Design Architecture

## 1. Reactive State Management
Using **Angular Signals** to manage the global state of transactions.
- `transactions = signal<Transaction[]>([])`
- `totalIncome = computed(() => ...)`
- `totalExpenses = computed(() => ...)`

## 2. Service Layer
- `AuthService`: Wraps AngularFire Auth.
- `FinanceService`: Handles Firestore queries and real-time snapshots using `collectionData`.

## 3. Security Rules (Firestore)
```javascript
service cloud.firestore {
  match /databases/{database}/documents {
    match /transactions/{id} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}