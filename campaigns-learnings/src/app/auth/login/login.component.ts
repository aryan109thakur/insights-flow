import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { RouterModule } from '@angular/router';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { CheckboxModule } from 'primeng/checkbox';
import { AuthService, LoginRequest } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    MessageModule,
    CheckboxModule,
    RouterModule
  ],
  template: `
    <div class="auth-layout">
      <div class="auth-container">
        <!-- HERO / Promo panel for larger screens -->
        <aside class="hero-panel" aria-hidden="true">
          <div class="hero-content">
            <div class="brand">
              <div class="brand-icon"><i class="pi pi-briefcase"></i></div>
              <h1>InsightsFlow</h1>
              <p class="muted">Enterprise Learning & Campaigns • Smart analytics • Secure</p>
            </div>

            <ul class="features">
              <li><strong>Track progress</strong><span> — Visualize team learning journeys</span></li>
              <li><strong>Campaigns</strong><span> — Run targeted learning drives</span></li>
              <li><strong>Insights</strong><span> — Actionable metrics and exports</span></li>
            </ul>

            <div class="sparkle" aria-hidden="true"></div>
          </div>
        </aside>

        <!-- Login Card -->
        <main class="card-panel">
          <div class="card-wrap">
            <div class="card-header">
              <h2>Welcome Back</h2>
              <p class="lead">Sign in to continue to your dashboard</p>
            </div>

            <form (ngSubmit)="onSubmit()" #loginForm="ngForm" class="login-form" autocomplete="on" novalidate>

              <div class="field">
                <label for="email">Email address</label>
                <input
                  pInputText
                  id="email"
                  name="email"
                  type="email"
                  [(ngModel)]="credentials.email"
                  required
                  email
                  #email="ngModel"
                  [attr.aria-invalid]="email.invalid && email.touched"
                  placeholder="you@company.com"
                  class="input"
                />
                <small class="field-error" *ngIf="email.invalid && email.touched">Enter a valid email</small>
              </div>

              <div class="field">
                <label for="password">Password</label>
                <p-password
                  id="password"
                  name="password"
                  [(ngModel)]="credentials.password"
                  required
                  #password="ngModel"
                  [attr.aria-invalid]="password.invalid && password.touched"
                  [feedback]="false"
                  [toggleMask]="true"
                  inputId="password-input"
                  class="input"
                  placeholder="••••••••"
                ></p-password>
                <small class="field-error" *ngIf="password.invalid && password.touched">Password is required</small>
              </div>

              <div class="options-row">
                <div class="remember">
                  <p-checkbox
                    id="remember"
                    [binary]="true"
                    [(ngModel)]="rememberMe"
                    name="remember"
                  ></p-checkbox>
                  <label for="remember">Remember me</label>
                </div>

                <a class="forgot" href="#" (click)="$event.preventDefault()">Forgot password?</a>
              </div>

              <div *ngIf="errorMessage" class="server-error" role="alert">
                <i class="pi pi-exclamation-triangle"></i>
                <span>{{ errorMessage }}</span>
              </div>

              <div class="actions">
                <p-button
                  type="submit"
                  [label]="loading ? 'Signing in...' : 'Sign in'"
                  icon="pi pi-sign-in"
                  [loading]="loading"
                  [disabled]="loginForm.invalid || loading"
                  [styleClass]="'primary-btn'"
                ></p-button>
              </div>

              <div class="alt-actions">
                <p class="signup">Don't have an account? <a [routerLink]="['/auth/register']">Get started</a></p>
              </div>
            </form>

            <footer class="card-footer">
              <small>&copy; 2024 Campaigns & Learnings. All rights reserved.</small>
            </footer>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [
    `:root{--bg-1: #0f172a; --bg-2: #1e293b; --accent: #3b82f6; --muted: #64748b; --card-bg: rgba(255,255,255,0.98)}

    /* Layout */
    .auth-layout{
      min-height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      padding:2rem;
      background: linear-gradient(180deg,var(--bg-1) 0%, var(--bg-2) 100%);
      font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
      color: #0f172a;
    }

    .auth-container{
      width:100%;
      max-width:1100px;
      display:grid;
      grid-template-columns: 1fr 420px;
      gap:2rem;
      align-items:stretch;
    }

    /* Hero panel (left) */
    .hero-panel{
      display:flex;
      align-items:center;
      justify-content:center;
      border-radius:16px;
      padding:2.5rem;
      color:white;
      background: linear-gradient(135deg, rgba(59,130,246,0.12), rgba(29,78,216,0.08));
      position:relative;
      overflow:hidden;
      box-shadow: 0 20px 50px rgba(2,6,23,0.6);
      border: 1px solid rgba(255,255,255,0.04);
    }

    .hero-content{max-width:540px}

    .brand{display:flex;align-items:center;gap:1rem;margin-bottom:1.25rem}
    .brand-icon{width:56px;height:56px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:linear-gradient(135deg,var(--accent),#1d4ed8);box-shadow:0 8px 20px rgba(59,130,246,0.18)}
    .brand h1{margin:0;font-size:1.75rem;font-weight:700;letter-spacing:-0.02em}
    .muted{color:rgba(255,255,255,0.85);margin:0;font-weight:500}

    .features{list-style:none;padding:0;margin:1.25rem 0 0 0}
    .features li{display:flex;gap:0.6rem;align-items:flex-start;padding:0.6rem 0;border-radius:8px}
    .features li strong{display:block;font-weight:700}
    .features li span{display:block;color:rgba(255,255,255,0.85);font-weight:500;margin-top:0.2rem}

    .sparkle{position:absolute;right:-40px;bottom:-40px;width:220px;height:220px;background:radial-gradient(circle at 30% 30%, rgba(59,130,246,0.18), transparent 20%), radial-gradient(circle at 70% 70%, rgba(16,185,129,0.06), transparent 30%);filter:blur(24px);opacity:0.9}

    /* Card panel (right) */
    .card-panel{display:flex;align-items:center;justify-content:center}
    .card-wrap{background:var(--card-bg);border-radius:14px;padding:2rem;box-shadow:0 20px 50px rgba(2,6,23,0.45);border:1px solid rgba(2,6,23,0.06);width:100%}

    .card-header{margin-bottom:1.25rem}
    .card-header h2{margin:0;font-size:1.25rem;color:#0f172a}
    .lead{margin:0;color:var(--muted)}

    .login-form{display:flex;flex-direction:column;gap:1rem}

    .field{display:flex;flex-direction:column}
    .field label{font-weight:600;color:#0f172a;margin-bottom:0.375rem}
    .input{padding:0.75rem 1rem;border-radius:10px;border:1px solid #e6e9ef;font-size:0.95rem;outline:none;transition:box-shadow .12s ease,border-color .12s ease}
    .input:focus{box-shadow:0 6px 20px rgba(59,130,246,0.12);border-color:var(--accent)}

    .field-error{color:#dc2626;font-size:0.8rem;margin-top:0.35rem}

    .options-row{display:flex;justify-content:space-between;align-items:center;margin-top:0.25rem}
    .remember{display:flex;align-items:center;gap:0.5rem}
    .forgot{color:var(--accent);text-decoration:none;font-weight:600}
    .forgot:hover{text-decoration:underline}

    .server-error{display:flex;align-items:center;gap:0.6rem;padding:0.6rem 0.8rem;background:#fff4f4;border:1px solid #ffdddd;border-radius:8px;color:#b91c1c;margin-top:0.4rem}

    .actions{margin-top:1rem}
    .primary-btn{width:100%;padding:0.9rem 1rem;border-radius:10px;background:linear-gradient(90deg,var(--accent),#1d4ed8);border:none;color:white;font-weight:700;box-shadow:0 8px 28px rgba(29,78,216,0.18)}
    .primary-btn:disabled{opacity:0.6;cursor:not-allowed}

    .alt-actions{margin-top:0.75rem;text-align:center}
    .signup{color:var(--muted);margin:0}

    .card-footer{margin-top:1.25rem;text-align:center;color:var(--muted)}

    /* Responsive */
    @media (max-width:1024px){
      .auth-container{grid-template-columns: 1fr 420px;gap:1rem}
      .hero-panel{padding:1.6rem}
    }

    @media (max-width:880px){
      .auth-container{grid-template-columns:1fr;max-width:640px}
      .hero-panel{order:2}
      .card-panel{order:1}
      .hero-panel{border-radius:12px;padding:1.25rem}
    }

    @media (max-width:480px){
      .auth-layout{padding:1rem}
      .card-wrap{padding:1.25rem}
      .brand h1{font-size:1.25rem}
      .features li{font-size:0.95rem}
    }

    /* Accessibility: high contrast and reduced motion */
    @media (prefers-contrast: high){
      .card-wrap{border:2px solid #000}
      .input{border:2px solid #000}
    }

    @media (prefers-reduced-motion: reduce){
      .sparkle{display:none}
      .primary-btn{transition:none}
    }
  `]
})
export class LoginComponent implements OnInit {
  credentials: LoginRequest = { email: '', password: '' };
  rememberMe = false;
  loading = false;
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    // Load remembered email if present
    try {
      const stored = localStorage.getItem('insights_remember');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.credentials.email = parsed.email || '';
        this.rememberMe = !!parsed.remember;
      }
    } catch (e) {
      // ignore
    }
  }

  onSubmit(): void {
    if (this.loading) return;

    this.loading = true;
    this.errorMessage = '';

    // Persist remember preference (only email, never password)
    try {
      if (this.rememberMe) {
        localStorage.setItem('insights_remember', JSON.stringify({ email: this.credentials.email, remember: true }));
      } else {
        localStorage.removeItem('insights_remember');
      }
    } catch (e) {
      // ignore storage errors
    }

    this.auth.login(this.credentials).subscribe({
      next: (response) => {
        this.loading = false;
        this.auth.setUser(response.user, response.token);
        this.toast.success('Login successful!');

        if (response.user.role === 'admin') {
          this.router.navigate(['/admin/campaigns']);
        } else {
          this.router.navigate(['/app/log-learning']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Login failed. Please try again.';
        this.toast.error('Login failed', this.errorMessage);
      }
    });
  }
}
