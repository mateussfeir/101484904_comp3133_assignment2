import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  template: `
    <section class="page-shell">
      <div class="page-card">
        <div class="page-header">
          <div>
            <h1 class="page-title">Employees</h1>
            <p class="page-subtitle">Browse, search, and manage staff records.</p>
          </div>
          <div class="inline-actions">
            <button mat-flat-button color="primary" type="button" routerLink="/employees/add">Add Employee</button>
          </div>
        </div>

        <div *ngIf="errorMessage" class="error-banner">{{ errorMessage }}</div>
        <div *ngIf="successMessage" class="info-banner">{{ successMessage }}</div>

        <div class="form-grid search-grid">
          <mat-form-field appearance="outline">
            <mat-label>Department</mat-label>
            <input matInput [(ngModel)]="department" placeholder="Engineering">
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Position</mat-label>
            <input matInput [(ngModel)]="position" placeholder="Developer">
          </mat-form-field>
        </div>

        <div class="inline-actions search-actions">
          <button mat-flat-button color="primary" type="button" (click)="search()" [disabled]="loading">Search</button>
          <button mat-button type="button" (click)="resetSearch()" [disabled]="loading">Reset</button>
        </div>

        <div *ngIf="loading" class="empty-state">
          <mat-spinner diameter="36"></mat-spinner>
        </div>

        <div *ngIf="!loading && !employees.length" class="empty-state">
          No employees found.
        </div>

        <div *ngIf="!loading && employees.length" class="table-wrap">
          <table mat-table [dataSource]="employees" class="mat-elevation-z0">
            <ng-container matColumnDef="firstName">
              <th mat-header-cell *matHeaderCellDef>First Name</th>
              <td mat-cell *matCellDef="let employee">{{ employee.firstName }}</td>
            </ng-container>

            <ng-container matColumnDef="lastName">
              <th mat-header-cell *matHeaderCellDef>Last Name</th>
              <td mat-cell *matCellDef="let employee">{{ employee.lastName }}</td>
            </ng-container>

            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef>Email</th>
              <td mat-cell *matCellDef="let employee">{{ employee.email }}</td>
            </ng-container>

            <ng-container matColumnDef="department">
              <th mat-header-cell *matHeaderCellDef>Department</th>
              <td mat-cell *matCellDef="let employee">{{ employee.department }}</td>
            </ng-container>

            <ng-container matColumnDef="position">
              <th mat-header-cell *matHeaderCellDef>Position</th>
              <td mat-cell *matCellDef="let employee">{{ employee.position }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let employee">
                <div class="inline-actions">
                  <button mat-stroked-button color="primary" type="button" (click)="view(employee.id)">View</button>
                  <button mat-stroked-button type="button" (click)="edit(employee.id)">Update</button>
                  <button mat-stroked-button color="warn" type="button" (click)="delete(employee.id)">Delete</button>
                </div>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .search-actions {
      margin-bottom: 20px;
    }
  `]
})
export class EmployeeListComponent implements OnInit {
  displayedColumns = ['firstName', 'lastName', 'email', 'department', 'position', 'actions'];
  employees: Employee[] = [];
  department = '';
  position = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly employeeService: EmployeeService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(keepSuccessMessage = false): void {
    this.loading = true;
    this.errorMessage = '';
    if (!keepSuccessMessage) {
      this.successMessage = '';
    }

    this.employeeService.getAllEmployees()
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: (employees) => {
          this.employees = employees;
        },
        error: (error) => {
          this.employees = [];
          this.errorMessage = error.message || 'Failed to load employees.';
        }
      });
  }

  search(): void {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.employeeService.searchEmployees(this.department.trim(), this.position.trim())
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: (employees) => {
          this.employees = employees;
        },
        error: (error) => {
          this.employees = [];
          this.errorMessage = error.message || 'Search failed.';
        }
      });
  }

  resetSearch(): void {
    this.department = '';
    this.position = '';
    this.loadEmployees();
  }

  view(id: string): void {
    this.router.navigate(['/employees', id]);
  }

  edit(id: string): void {
    this.router.navigate(['/employees/edit', id]);
  }

  delete(id: string): void {
    if (!window.confirm('Delete this employee?')) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.employeeService.deleteEmployee(id)
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: () => {
          this.successMessage = 'Employee deleted successfully.';
          this.loadEmployees(true);
        },
        error: (error) => {
          this.errorMessage = error.message || 'Delete failed.';
        }
      });
  }
}
