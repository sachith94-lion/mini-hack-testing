import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../constants/categories';
import type { Transaction } from '../../models/transaction.model';
@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './transaction-form.component.html',
  styleUrl: './transaction-form.component.scss',
})
export class TransactionFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly finance = inject(FinanceService);

  readonly open = input.required<boolean>();
  readonly editing = input<Transaction | null>(null);

  readonly closed = output<void>();
  readonly saved = output<void>();

  readonly expenseCats = EXPENSE_CATEGORIES;
  readonly incomeCats = INCOME_CATEGORIES;

  /** Amount must not default to 0 — `Validators.min(0.01)` would keep the form invalid with no visible error. */
  readonly form = this.fb.group({
    type: this.fb.nonNullable.control<'income' | 'expense'>('expense'),
    category: this.fb.nonNullable.control('food'),
    amount: this.fb.control<number | null>(null, [Validators.required, Validators.min(0.01)]),
    date: this.fb.nonNullable.control(this.toInputDate(new Date())),
    note: this.fb.nonNullable.control(''),
  });

  error: string | null = null;
  saving = false;

  constructor() {
    effect(() => {
      const tx = this.editing();
      if (!tx) {
        this.form.reset({
          type: 'expense',
          category: 'food',
          amount: null,
          date: this.toInputDate(new Date()),
          note: '',
        });
        return;
      }
      const d = tx.date instanceof Date ? tx.date : new Date((tx.date as { seconds: number }).seconds * 1000);
      this.form.patchValue({
        type: tx.type,
        category: tx.category,
        amount: tx.amount,
        date: this.toInputDate(d),
        note: tx.note ?? '',
      });
    });
  }

  categoriesForType(): { id: string; label: string }[] {
    return this.form.controls.type.value === 'expense'
      ? this.expenseCats
      : this.incomeCats;
  }

  onTypeChange(): void {
    const first = this.categoriesForType()[0]?.id ?? 'food';
    this.form.patchValue({ category: first });
  }

  close(): void {
    this.closed.emit();
  }

  async submit(): Promise<void> {
    this.error = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Enter an amount greater than 0.';
      return;
    }
    const v = this.form.getRawValue();
    const amt = v.amount;
    if (amt == null || amt < 0.01) {
      this.error = 'Enter an amount greater than 0.';
      return;
    }
    const date = new Date(v.date + 'T12:00:00');
    this.saving = true;
    try {
      const edit = this.editing();
      if (edit) {
        await this.finance.updateTransaction(edit.id, {
          type: v.type!,
          category: v.category,
          amount: amt,
          date,
          note: v.note,
        });
      } else {
        await this.finance.addTransaction({
          type: v.type!,
          category: v.category,
          amount: amt,
          date,
          note: v.note,
        });
      }
      this.saved.emit();
      this.close();
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Could not save';
    } finally {
      this.saving = false;
    }
  }

  private toInputDate(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
}
