import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="panel about-panel" aria-labelledby="about-title">
      <h1 id="about-title">О приложении</h1>
      <p>«Мои задачи» — простой планировщик. Добавляйте дела, отмечайте выполненные и следите за прогрессом.</p>
      <p>Список сохраняется при переходах между страницами. После обновления страницы снова появятся три начальные задачи.</p>
      <a class="button primary" routerLink="/tasks">К списку задач</a>
    </section>
  `,
})
export class AboutPageComponent {}
