import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  template: `
    <section class="page-shell">
      <div class="auth-card">
        <h1 class="page-title">Sign Up</h1>
        <p class="page-subtitle">Create an account to manage employees.</p>

        <div *ngIf="errorMessage" class="error-banner">{{ errorMessage }}</div>

        <form [formGroup]="signupForm" (ngSubmit)="submit()">
          <div class="form-grid">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Username</mat-label>
              <input matInput formControlName="username">
              <mat-error *ngIf="usernameCtrl.hasError('required')">Username is required.</mat-error>
            </mat-form-field>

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
              <mat-error *ngIf="passwordCtrl.hasError('minlength')">Use at least 6 characters.</mat-error>
            </mat-form-field>
          </div>

          <div class="form-actions">
            <button mat-flat-button color="primary" type="submit" [disabled]="loading">
              {{ loading ? 'Creating account...' : 'Sign Up' }}
            </button>
            <a mat-button routerLink="/login">Back to login</a>
          </div>
        </form>
      </div>
    </section>
  `
})
export class SignupComponent {
  loading = false;
  errorMessage = '';

  readonly signupForm = this.formBuilder.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  get usernameCtrl() {
    return this.signupForm.controls.username;
  }

  get emailCtrl() {
    return this.signupForm.controls.email;
  }

  get passwordCtrl() {
    return this.signupForm.controls.password;
  }

  submit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { username, email, password } = this.signupForm.getRawValue();
    this.authService.signup(username || '', email || '', password || '')
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: () => this.router.navigate(['/employees']),
        error: (error) => {
          this.errorMessage = error.message || 'Signup failed.';
        }
      });
  }
}
