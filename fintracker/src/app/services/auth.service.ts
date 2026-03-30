import { Injectable, computed, inject, signal } from '@angular/core';
import { Auth, User, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);

  private readonly userSignal = signal<User | null>(null);
  readonly user = this.userSignal.asReadonly();
  readonly uid = computed(() => this.userSignal()?.uid ?? null);
  readonly isLoggedIn = computed(() => !!this.userSignal());

  constructor() {
    onAuthStateChanged(this.auth, (u) => this.userSignal.set(u));
  }

  async signInWithGoogle(): Promise<void> {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(this.auth, provider);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}
