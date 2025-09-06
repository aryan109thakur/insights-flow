import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, LoginRequest } from '../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-50">
        <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%236366f1&quot; fill-opacity=&quot;0.03&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;2&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
      </div>
      
      <!-- Login Container -->
      <div class="relative w-full max-w-md">
        <!-- Main Card -->
        <div class="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl p-8 space-y-6">
          <!-- Header -->
          <div class="text-center space-y-4">

            <div>
              <h1 class="text-2xl font-bold text-gray-900">InsightsFlow</h1>
              <p class="text-gray-600 text-sm mt-1">Sign in to your account to continue</p>
            </div>
          </div>
          

          <!-- Login Form -->
          <form (ngSubmit)="onSubmit()" #loginForm="ngForm" class="space-y-5">
            <!-- Email Field -->

            <div class="space-y-2">
              <label for="email" class="block text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i class="pi pi-envelope text-gray-400 text-sm"></i>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  [(ngModel)]="credentials.email"
                  required
                  email
                  #email="ngModel"
                  placeholder="Enter your email"
                  class="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 placeholder-gray-400 text-gray-900"
                />
              </div>
              <div *ngIf="email.invalid && email.touched" class="text-red-500 text-xs mt-1">
                Please enter a valid email address
              </div>
            </div>

            <!-- Password Field -->
            
            <div class="space-y-2">
              <label for="password" class="block text-sm font-semibold text-gray-700">
                Password
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i class="pi pi-lock text-gray-400 text-sm"></i>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  [(ngModel)]="credentials.password"
                  required
                  #password="ngModel"
                  placeholder="Enter your password"
                  class="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 placeholder-gray-400 text-gray-900"
                />
              </div>
              <div *ngIf="password.invalid && password.touched" class="text-red-500 text-xs mt-1">
                Password is required
              </div>
            </div>

            <!-- Remember Me & Forgot Password -->
            <div class="flex items-center justify-between">
              <label class="flex items-center space-x-2 cursor-pointer">
              </label>
              <a href="#" class="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                Forgot password?
              </a>
            </div>

            <!-- Login Button -->
            <button
              type="submit"
              [disabled]="loginForm.invalid || loading"
              class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span *ngIf="!loading" class="flex items-center justify-center space-x-2">
                <span>Sign In</span>
                <i class="pi pi-sign-in text-sm"></i>
              </span>
              <span *ngIf="loading" class="flex items-center justify-center space-x-2">
                <i class="pi pi-spin pi-spinner text-sm"></i>
                <span>Signing In...</span>
              </span>
            </button>
          </form>


        <!-- Decorative Elements -->
        <div class="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-xl"></div>
        <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"></div>
      </div>
    </div>
  `,
  styles: []
})
export class LoginComponent implements OnInit {
  credentials: LoginRequest = { email: '', password: '' };
  rememberMe = false;
  loading = false;
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private toastr: ToastrService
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
        this.toastr.success('Login successful!', 'success');

        if (response.user.role === 'admin') {
          this.router.navigate(['/admin/campaigns']);
        } else {
          this.router.navigate(['/app/log-learning']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Login failed. Please try again.';
        this.toastr.error('Login failed', this.errorMessage);
      }
    });
  }
}
