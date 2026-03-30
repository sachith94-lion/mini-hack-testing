import { Injectable, signal } from '@angular/core';
import type { Transaction } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class UiService {
  readonly formOpen = signal(false);
  readonly editingTransaction = signal<Transaction | null>(null);

  openAdd(): void {
    this.editingTransaction.set(null);
    this.formOpen.set(true);
  }

  openEdit(tx: Transaction): void {
    this.editingTransaction.set(tx);
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.editingTransaction.set(null);
  }
}
