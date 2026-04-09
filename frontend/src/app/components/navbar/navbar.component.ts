import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  template: `
    <mat-toolbar color="primary" class="nav-toolbar">
      <div class="brand" routerLink="/employees">Employee Manager</div>
      <span class="toolbar-spacer"></span>
      <ng-container *ngIf="authService.authState$ | async; else guestActions">
        <a mat-button routerLink="/employees">Employees</a>
        <a mat-button routerLink="/employees/add">Add Employee</a>
        <button mat-stroked-button color="accent" type="button" (click)="logout()">Logout</button>
      </ng-container>
      <ng-template #guestActions>
        <a mat-button routerLink="/login">Login</a>
        <a mat-flat-button color="accent" routerLink="/signup">Sign Up</a>
      </ng-template>
    </mat-toolbar>
  `,
  styles: [`
    .nav-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 8px 22px rgba(24, 71, 181, 0.2);
    }

    .brand {
      font-weight: 700;
      cursor: pointer;
      letter-spacing: 0.02em;
    }
  `]
})
export class NavbarComponent {
  constructor(
    public readonly authService: AuthService,
    private readonly router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
