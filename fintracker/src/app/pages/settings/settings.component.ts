import { Component, effect, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'LKR', 'AUD', 'CAD'];

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly finance = inject(FinanceService);

  readonly currencies = CURRENCIES;

  readonly form = this.fb.nonNullable.group({
    monthlyBudget: [2000, [Validators.required, Validators.min(0)]],
    monthlyIncome: [0, [Validators.required, Validators.min(0)]],
    savingsTarget: [200, [Validators.required, Validators.min(0)]],
    currency: ['USD', Validators.required],
  });

  saving = false;
  message: string | null = null;

  constructor() {
    effect(() => {
      const s = this.finance.settings();
      if (!s) return;
      this.form.patchValue({
        monthlyBudget: s.monthlyBudget,
        monthlyIncome: s.monthlyIncome,
        savingsTarget: s.savingsTarget,
        currency: s.currency,
      });
    });
  }

  async save(): Promise<void> {
    this.message = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    try {
      await this.finance.saveSettings(this.form.getRawValue());
      this.message = 'Saved.';
    } catch (e) {
      this.message = e instanceof Error ? e.message : 'Could not save';
    } finally {
      this.saving = false;
    }
  }
}
