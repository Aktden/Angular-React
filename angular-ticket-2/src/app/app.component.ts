import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="topbar">
      <div class="shell topbar-inner">
        <a class="brand" routerLink="/tasks">
          <span class="brand-icon" aria-hidden="true"></span>
          Мои задачи
        </a>
        <nav class="navigation" aria-label="Основная навигация">
          <a routerLink="/tasks" routerLinkActive="active" ariaCurrentWhenActive="page">Задачи</a>
          <a routerLink="/about" routerLinkActive="active" ariaCurrentWhenActive="page">О приложении</a>
        </nav>
      </div>
    </header>
    <main class="shell main-content">
      <router-outlet />
    </main>
  `,
})
export class AppComponent {}
