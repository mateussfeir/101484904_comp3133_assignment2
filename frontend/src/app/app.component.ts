import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar>
    <main class="app-shell">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .app-shell {
      min-height: calc(100vh - 64px);
    }
  `]
})
export class AppComponent {}
