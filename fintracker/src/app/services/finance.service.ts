import { Injectable, computed, effect, inject, signal } from '@angular/core';
import {
  Firestore,
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDoc,
  setDoc,
  onSnapshot,
  Timestamp,
} from '@angular/fire/firestore';
import type { Transaction } from '../models/transaction.model';
import { AuthService } from './auth.service';
import type { UserSettings } from '../models/user-settings.model';

function toDate(value: Transaction['date']): Date {
  if (value instanceof Date) return value;
  if (value && typeof value === 'object' && 'seconds' in value) {
    return new Timestamp(value.seconds, value.nanoseconds ?? 0).toDate();
  }
  return new Date();
}

const defaultSettings = (userId: string): UserSettings => ({
  userId,
  monthlyBudget: 2000,
  monthlyIncome: 0,
  savingsTarget: 200,
  currency: 'USD',
});

@Injectable({ providedIn: 'root' })
export class FinanceService {
  private readonly firestore = inject(Firestore);
  private readonly authService = inject(AuthService);

  readonly transactions = signal<Transaction[]>([]);
  readonly settings = signal<UserSettings | null>(null);

  private unsubTx: (() => void) | null = null;
  private unsubSettings: (() => void) | null = null;

  constructor() {
    effect(
      () => {
        const uid = this.authService.user()?.uid ?? null;
        this.teardownListeners();
        if (!uid) {
          this.transactions.set([]);
          this.settings.set(null);
          return;
        }
        this.subscribeTransactions(uid);
        this.subscribeSettings(uid);
      },
      { allowSignalWrites: true }
    );
  }

  private teardownListeners(): void {
    this.unsubTx?.();
    this.unsubTx = null;
    this.unsubSettings?.();
    this.unsubSettings = null;
  }

  private subscribeTransactions(uid: string): void {
    const q = query(collection(this.firestore, 'transactions'), where('userId', '==', uid));
    this.unsubTx = onSnapshot(q, (snap) => {
      const rows: Transaction[] = snap.docs.map((d) => {
        const data = d.data() as Omit<Transaction, 'id'>;
        return {
          id: d.id,
          ...data,
          amount: typeof data.amount === 'number' ? data.amount : Number(data.amount),
        };
      });
      rows.sort((a, b) => toDate(b.date).getTime() - toDate(a.date).getTime());
      this.transactions.set(rows);
    });
  }

  private subscribeSettings(uid: string): void {
    const ref = doc(this.firestore, 'userSettings', uid);
    this.unsubSettings = onSnapshot(ref, async (snap) => {
      if (!snap.exists()) {
        const init = defaultSettings(uid);
        await setDoc(ref, init);
        this.settings.set(init);
        return;
      }
      const data = snap.data() as UserSettings;
      this.settings.set({
        ...defaultSettings(uid),
        ...data,
        userId: uid,
        monthlyBudget: Number(data.monthlyBudget) || 0,
        monthlyIncome: Number(data.monthlyIncome) || 0,
        savingsTarget: Number(data.savingsTarget) || 0,
        currency: data.currency || 'USD',
      });
    });
  }

  readonly normalizedTransactions = computed(() =>
    this.transactions().map((t) => ({
      ...t,
      date: toDate(t.date),
    }))
  );

  async saveSettings(partial: Partial<Omit<UserSettings, 'userId'>>): Promise<void> {
    const uid = this.authService.user()?.uid;
    if (!uid) return;
    const ref = doc(this.firestore, 'userSettings', uid);
    const cur = this.settings();
    const next = { ...defaultSettings(uid), ...cur, ...partial, userId: uid };
    await setDoc(ref, next);
  }

  async addTransaction(
    tx: Omit<Transaction, 'id' | 'userId'> & { userId?: string }
  ): Promise<void> {
    const uid = this.authService.user()?.uid;
    if (!uid) throw new Error('Not signed in');
    const payload = {
      userId: uid,
      type: tx.type,
      category: tx.category,
      amount: Number(tx.amount),
      date: Timestamp.fromDate(toDate(tx.date)),
      note: tx.note ?? '',
    };
    await addDoc(collection(this.firestore, 'transactions'), payload);
  }

  async updateTransaction(id: string, tx: Partial<Omit<Transaction, 'id' | 'userId'>>): Promise<void> {
    const uid = this.authService.user()?.uid;
    if (!uid) throw new Error('Not signed in');
    const ref = doc(this.firestore, 'transactions', id);
    const snap = await getDoc(ref);
    if (!snap.exists() || snap.data()['userId'] !== uid) throw new Error('Forbidden');
    const patch: {
      type?: string;
      category?: string;
      amount?: number;
      date?: Timestamp;
      note?: string;
    } = {};
    if (tx.type !== undefined) patch.type = tx.type;
    if (tx.category !== undefined) patch.category = tx.category;
    if (tx.amount !== undefined) patch.amount = Number(tx.amount);
    if (tx.date !== undefined) patch.date = Timestamp.fromDate(toDate(tx.date));
    if (tx.note !== undefined) patch.note = tx.note;
    await updateDoc(ref, patch);
  }

  async deleteTransaction(id: string): Promise<void> {
    const uid = this.authService.user()?.uid;
    if (!uid) throw new Error('Not signed in');
    const ref = doc(this.firestore, 'transactions', id);
    const snap = await getDoc(ref);
    if (!snap.exists() || snap.data()['userId'] !== uid) throw new Error('Forbidden');
    await deleteDoc(ref);
  }
}
