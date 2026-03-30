import type { Transaction } from '../models/transaction.model';
import { categoryLabel } from '../constants/categories';
import { expensesByCategory, monthExpenseTotal } from './monthly-stats';

export function buildInsights(
  transactions: Transaction[],
  monthlyBudget: number,
  ref: Date
): string[] {
  const tips: string[] = [];
  const spent = monthExpenseTotal(transactions, ref);

  if (monthlyBudget > 0) {
    const pct = (spent / monthlyBudget) * 100;
    if (pct >= 100) {
      tips.push('You have reached or exceeded your monthly budget.');
    } else if (pct >= 80) {
      tips.push(`You have used about ${pct.toFixed(0)}% of your monthly budget — spending room is tight.`);
    } else if (pct >= 50) {
      tips.push(`About ${pct.toFixed(0)}% of your budget is used — still on track if you pace yourself.`);
    }
  }

  const byCat = expensesByCategory(transactions, ref);
  const top = byCat[0];
  if (top && top.total > 0) {
    tips.push(`Largest category this month: ${categoryLabel(top.category)}.`);
  }

  const food = byCat.find((c) => c.category === 'food');
  if (food && byCat.length > 1) {
    const second = byCat[1];
    if (food.total > second.total * 1.5) {
      tips.push('Food is a big share of spending this month — meal planning could help.');
    }
  }

  return tips.slice(0, 4);
}
