export interface CategoryDef {
  id: string;
  label: string;
  /** Key for `app-icon` (Lucide-style SVG set). */
  iconName: string;
}

export const EXPENSE_CATEGORIES: CategoryDef[] = [
  { id: 'food', label: 'Food', iconName: 'food' },
  { id: 'transport', label: 'Transport', iconName: 'transport' },
  { id: 'bills', label: 'Bills', iconName: 'bills' },
  { id: 'entertainment', label: 'Entertainment', iconName: 'entertainment' },
  { id: 'health', label: 'Health', iconName: 'health' },
  { id: 'shopping', label: 'Shopping', iconName: 'shopping' },
  { id: 'other', label: 'Other', iconName: 'other' },
];

export const INCOME_CATEGORIES: CategoryDef[] = [
  { id: 'salary', label: 'Salary', iconName: 'salary' },
  { id: 'freelance', label: 'Freelance', iconName: 'freelance' },
  { id: 'investment', label: 'Investment', iconName: 'investment' },
  { id: 'other-income', label: 'Other', iconName: 'other-income' },
];

export function categoryIconName(categoryId: string): string {
  const all = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
  return all.find((c) => c.id === categoryId)?.iconName ?? 'other';
}

export function categoryLabel(categoryId: string): string {
  const all = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
  return all.find((c) => c.id === categoryId)?.label ?? categoryId;
}
