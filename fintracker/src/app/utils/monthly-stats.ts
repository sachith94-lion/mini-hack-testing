import type { Transaction } from '../models/transaction.model';

export function toJsDate(d: unknown): Date {
  if (d instanceof Date) return d;
  if (
    d &&
    typeof d === 'object' &&
    'toDate' in (d as object) &&
    typeof (d as { toDate?: () => Date }).toDate === 'function'
  ) {
    return (d as { toDate: () => Date }).toDate();
  }
  if (d && typeof d === 'object' && 'seconds' in (d as object)) {
    const s = (d as { seconds: number }).seconds;
    const ns = (d as { nanoseconds?: number }).nanoseconds ?? 0;
    return new Date(s * 1000 + ns / 1e6);
  }
  return new Date();
}

export function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function monthExpenseTotal(transactions: Transaction[], ref: Date): number {
  return transactions
    .filter((t) => t.type === 'expense' && isSameMonth(toJsDate(t.date), ref))
    .reduce((s, t) => s + Number(t.amount), 0);
}

export function monthIncomeTotal(transactions: Transaction[], ref: Date): number {
  return transactions
    .filter((t) => t.type === 'income' && isSameMonth(toJsDate(t.date), ref))
    .reduce((s, t) => s + Number(t.amount), 0);
}

export function expensesByCategory(
  transactions: Transaction[],
  ref: Date
): { category: string; total: number }[] {
  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== 'expense' || !isSameMonth(toJsDate(t.date), ref)) continue;
    const prev = map.get(t.category) ?? 0;
    map.set(t.category, prev + Number(t.amount));
  }
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

export function monthlyExpenseTotals(
  transactions: Transaction[],
  monthsBack: number,
  ref: Date
): { label: string; month: Date; total: number }[] {
  const out: { label: string; month: Date; total: number }[] = [];
  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(ref.getFullYear(), ref.getMonth() - i, 1);
    const total = monthExpenseTotal(transactions, d);
    out.push({
      label: d.toLocaleString(undefined, { month: 'short', year: '2-digit' }),
      month: d,
      total,
    });
  }
  return out;
}
