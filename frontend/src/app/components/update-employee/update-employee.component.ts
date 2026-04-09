import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { EmployeeInput } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-update-employee',
  template: `
    <section class="page-shell">
      <div class="page-card">
        <div class="page-header">
          <div>
            <h1 class="page-title">Update Employee</h1>
            <p class="page-subtitle">Edit employee details and save changes.</p>
          </div>
        </div>

        <div *ngIf="errorMessage" class="error-banner">{{ errorMessage }}</div>

        <div *ngIf="loadingInitial" class="empty-state">
          <mat-spinner diameter="36"></mat-spinner>
        </div>

        <form *ngIf="!loadingInitial" [formGroup]="employeeForm" (ngSubmit)="submit()">
          <div class="form-grid">
            <mat-form-field appearance="outline">
              <mat-label>First Name</mat-label>
              <input matInput formControlName="firstName">
              <mat-error *ngIf="control('firstName').hasError('required')">First name is required.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Last Name</mat-label>
              <input matInput formControlName="lastName">
              <mat-error *ngIf="control('lastName').hasError('required')">Last name is required.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
              <mat-error *ngIf="control('email').hasError('required')">Email is required.</mat-error>
              <mat-error *ngIf="control('email').hasError('email')">Enter a valid email address.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Gender</mat-label>
              <mat-select formControlName="gender">
                <mat-option *ngFor="let option of genderOptions" [value]="option">{{ option }}</mat-option>
              </mat-select>
              <mat-error *ngIf="control('gender').hasError('required')">Gender is required.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Department</mat-label>
              <input matInput formControlName="department">
              <mat-error *ngIf="control('department').hasError('required')">Department is required.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Position</mat-label>
              <input matInput formControlName="position">
              <mat-error *ngIf="control('position').hasError('required')">Position is required.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Salary</mat-label>
              <input matInput type="number" formControlName="salary">
              <mat-error *ngIf="control('salary').hasError('required')">Salary is required.</mat-error>
              <mat-error *ngIf="control('salary').hasError('min')">Salary must be positive.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Profile Picture URL</mat-label>
              <input matInput formControlName="profilePicture">
            </mat-form-field>
          </div>

          <div class="form-actions">
            <button mat-flat-button color="primary" type="submit" [disabled]="saving">
              {{ saving ? 'Updating...' : 'Update Employee' }}
            </button>
            <button mat-button type="button" [routerLink]="['/employees', employeeId]">Cancel</button>
          </div>
        </form>
      </div>
    </section>
  `
})
export class UpdateEmployeeComponent implements OnInit {
  employeeId = '';
  loadingInitial = true;
  saving = false;
  errorMessage = '';
  genderOptions = ['Male', 'Female', 'Other'];

  readonly employeeForm = this.formBuilder.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    gender: ['', [Validators.required]],
    salary: [null as number | null, [Validators.required, Validators.min(0.01)]],
    department: ['', [Validators.required]],
    position: ['', [Validators.required]],
    profilePicture: ['']
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.employeeId) {
      this.loadingInitial = false;
      this.errorMessage = 'Employee ID is missing.';
      return;
    }

    this.loadEmployee();
  }

  control(name: keyof typeof this.employeeForm.controls) {
    return this.employeeForm.controls[name];
  }

  loadEmployee(): void {
    this.employeeService.getEmployeeById(this.employeeId)
      .pipe(finalize(() => {
        this.loadingInitial = false;
      }))
      .subscribe({
        next: (employee) => {
          if (!employee) {
            this.errorMessage = 'Employee not found.';
            return;
          }

          this.employeeForm.patchValue({
            firstName: employee.firstName,
            lastName: employee.lastName,
            email: employee.email,
            gender: employee.gender,
            salary: employee.salary,
            department: employee.department,
            position: employee.position,
            profilePicture: employee.profilePicture || ''
          });
        },
        error: (error) => {
          this.errorMessage = error.message || 'Unable to load employee.';
        }
      });
  }

  submit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const payload = this.employeeForm.getRawValue() as Partial<EmployeeInput>;
    this.employeeService.updateEmployee(this.employeeId, payload)
      .pipe(finalize(() => {
        this.saving = false;
      }))
      .subscribe({
        next: (employee) => {
          this.router.navigate(['/employees', employee.id]);
        },
        error: (error) => {
          this.errorMessage = error.message || 'Unable to update employee.';
        }
      });
  }
}
