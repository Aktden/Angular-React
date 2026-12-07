import { Component, input, output } from '@angular/core';

import { Task } from './tasks.data';

@Component({
  selector: 'li[app-task-item]',
  standalone: true,
  host: { '[class.completed]': 'task().completed' },
  template: `
    <span class="task-marker" aria-hidden="true"></span>
    <span class="task-title">{{ task().title }}</span>
    <div class="task-actions">
      <button class="button status-button" type="button" (click)="toggled.emit()">
        {{ task().completed ? 'Вернуть' : 'Выполнено' }}
      </button>
      <button class="button delete-button" type="button" (click)="removed.emit()">Удалить</button>
    </div>
  `,
})
export class TaskItemComponent {
  readonly task = input.required<Task>();
  readonly toggled = output<void>();
  readonly removed = output<void>();
}
