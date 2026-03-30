import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FinanceService } from '../../services/finance.service';
import { categoryLabel } from '../../constants/categories';
import {
  expensesByCategory,
  monthExpenseTotal,
  monthIncomeTotal,
  monthlyExpenseTotals,
} from '../../utils/monthly-stats';
import { formatMoney } from '../../utils/format';
import { buildInsights } from '../../utils/insights';
import { CategoryChartComponent } from '../../components/category-chart/category-chart.component';
import { TrendChartComponent } from '../../components/trend-chart/trend-chart.component';
import { AppIconComponent } from '../../shared/app-icon.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CategoryChartComponent, TrendChartComponent, DatePipe, RouterLink, AppIconComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly finance = inject(FinanceService);

  readonly now = () => new Date();

  readonly currency = computed(() => this.finance.settings()?.currency ?? 'USD');

  readonly monthIncome = computed(() => monthIncomeTotal(this.finance.transactions(), this.now()));

  readonly monthExpenses = computed(() => monthExpenseTotal(this.finance.transactions(), this.now()));

  readonly balance = computed(() => this.monthIncome() - this.monthExpenses());

  readonly monthlyBudget = computed(() => this.finance.settings()?.monthlyBudget ?? 0);

  readonly budgetUsedPct = computed(() => {
    const b = this.monthlyBudget();
    if (!b) return 0;
    return Math.min(100, (this.monthExpenses() / b) * 100);
  });

  readonly categoryLabels = computed(() =>
    expensesByCategory(this.finance.transactions(), this.now()).map((c) => categoryLabel(c.category))
  );

  readonly categoryValues = computed(() =>
    expensesByCategory(this.finance.transactions(), this.now()).map((c) => c.total)
  );

  readonly trend = computed(() => {
    const rows = monthlyExpenseTotals(this.finance.transactions(), 6, this.now());
    return {
      labels: rows.map((r) => r.label),
      values: rows.map((r) => r.total),
    };
  });

  readonly insights = computed(() =>
    buildInsights(this.finance.transactions(), this.monthlyBudget(), this.now())
  );

  format(n: number): string {
    return formatMoney(n, this.currency());
  }
}
