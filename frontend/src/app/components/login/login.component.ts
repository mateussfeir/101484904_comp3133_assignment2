import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <section class="page-shell">
      <div class="auth-card">
        <h1 class="page-title">Login</h1>
        <p class="page-subtitle">Access the employee dashboard with your account.</p>

        <div *ngIf="errorMessage" class="error-banner">{{ errorMessage }}</div>

        <form [formGroup]="loginForm" (ngSubmit)="submit()">
          <div class="form-grid">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
              <mat-error *ngIf="emailCtrl.hasError('required')">Email is required.</mat-error>
              <mat-error *ngIf="emailCtrl.hasError('email')">Enter a valid email address.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" formControlName="password">
              <mat-error *ngIf="passwordCtrl.hasError('required')">Password is required.</mat-error>
            </mat-form-field>
          </div>

          <div class="form-actions">
            <button mat-flat-button color="primary" type="submit" [disabled]="loading">
              {{ loading ? 'Signing in...' : 'Login' }}
            </button>
            <a mat-button routerLink="/signup">Create account</a>
          </div>
        </form>
      </div>
    </section>
  `
})
export class LoginComponent {
  loading = false;
  errorMessage = '';

  readonly loginForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  get emailCtrl() {
    return this.loginForm.controls.email;
  }

  get passwordCtrl() {
    return this.loginForm.controls.password;
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.getRawValue();
    this.authService.login(email || '', password || '')
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: () => this.router.navigate(['/employees']),
        error: (error) => {
          this.errorMessage = error.message || 'Login failed.';
        }
      });
  }
}
