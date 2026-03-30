import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FinanceService } from '../../services/finance.service';
import { UiService } from '../../services/ui.service';
import { categoryIconName, categoryLabel } from '../../constants/categories';
import { formatMoney } from '../../utils/format';
import { toJsDate } from '../../utils/monthly-stats';
import type { Transaction } from '../../models/transaction.model';
import { AppIconComponent } from '../../shared/app-icon.component';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [DatePipe, AppIconComponent],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss',
})
export class HistoryComponent {
  readonly finance = inject(FinanceService);
  readonly ui = inject(UiService);

  categoryLabel = categoryLabel;
  categoryIconName = categoryIconName;

  format(tx: Transaction): string {
    return formatMoney(tx.amount, this.finance.settings()?.currency ?? 'USD');
  }

  dateOf(tx: Transaction): Date {
    return toJsDate(tx.date);
  }

  edit(tx: Transaction): void {
    this.ui.openEdit(tx);
  }

  async remove(tx: Transaction): Promise<void> {
    if (!confirm('Delete this transaction?')) return;
    await this.finance.deleteTransaction(tx.id);
  }
}
