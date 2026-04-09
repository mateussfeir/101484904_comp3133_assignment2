import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-details',
  template: `
    <section class="page-shell">
      <div class="page-card">
        <div class="page-header">
          <div>
            <h1 class="page-title">Employee Details</h1>
            <p class="page-subtitle">Review the full employee record.</p>
          </div>
          <div class="inline-actions" *ngIf="employee">
            <button mat-stroked-button type="button" [routerLink]="['/employees/edit', employee.id]">Update</button>
            <button mat-button type="button" routerLink="/employees">Back to list</button>
          </div>
        </div>

        <div *ngIf="errorMessage" class="error-banner">{{ errorMessage }}</div>

        <div *ngIf="loading" class="empty-state">
          <mat-spinner diameter="36"></mat-spinner>
        </div>

        <ng-container *ngIf="!loading && employee">
          <div class="info-banner" *ngIf="employee.profilePicture">
            Profile picture URL saved as plain text: {{ employee.profilePicture }}
          </div>

          <div class="detail-list">
            <div class="detail-item" *ngFor="let item of detailItems">
              <span class="detail-label">{{ item.label }}</span>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
        </ng-container>
      </div>
    </section>
  `
})
export class EmployeeDetailsComponent implements OnInit {
  employee: Employee | null = null;
  loading = true;
  errorMessage = '';
  detailItems: Array<{ label: string; value: string }> = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const employeeId = this.route.snapshot.paramMap.get('id') || '';

    if (!employeeId) {
      this.loading = false;
      this.errorMessage = 'Employee ID is missing.';
      return;
    }

    this.employeeService.getEmployeeById(employeeId)
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: (employee) => {
          if (!employee) {
            this.employee = null;
            this.detailItems = [];
            this.errorMessage = 'Employee not found.';
            return;
          }

          this.employee = employee;
          this.detailItems = [
            { label: 'Full Name', value: `${employee.firstName} ${employee.lastName}`.trim() },
            { label: 'Email', value: employee.email },
            { label: 'Department', value: employee.department },
            { label: 'Position', value: employee.position },
            { label: 'Gender', value: employee.gender },
            { label: 'Salary', value: `$${employee.salary.toFixed(2)}` },
            { label: 'Created', value: employee.createdAt ? new Date(employee.createdAt).toLocaleString() : 'N/A' },
            { label: 'Updated', value: employee.updatedAt ? new Date(employee.updatedAt).toLocaleString() : 'N/A' }
          ];
        },
        error: (error) => {
          this.errorMessage = error.message || 'Unable to load employee.';
        }
      });
  }
}
