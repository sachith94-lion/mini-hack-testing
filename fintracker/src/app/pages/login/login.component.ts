import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { AppIconComponent } from '../../shared/app-icon.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [AppIconComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);

  busy = false;
  error: string | null = null;

  async signIn(): Promise<void> {
    this.error = null;
    this.busy = true;
    try {
      await this.auth.signInWithGoogle();
    } catch (e) {
      this.error = e instanceof Error ? e.message : 'Sign-in failed';
    } finally {
      this.busy = false;
    }
  }
}
