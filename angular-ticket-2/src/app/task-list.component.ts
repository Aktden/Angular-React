import { Component, input, output } from '@angular/core';

import { TaskItemComponent } from './task-item.component';
import { Task } from './tasks.data';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItemComponent],
  template: `
    @if (tasks().length) {
      <ul class="task-list" aria-label="Список задач" role="list">
        @for (task of tasks(); track task.id) {
          <li
            app-task-item
            class="task-card"
            [task]="task"
            (toggled)="toggled.emit(task.id)"
            (removed)="removed.emit(task.id)"
          ></li>
        }
      </ul>
    } @else {
      <p class="empty-state">Список пуст. Добавьте новую задачу.</p>
    }
  `,
})
export class TaskListComponent {
  readonly tasks = input.required<readonly Task[]>();
  readonly toggled = output<number>();
  readonly removed = output<number>();
}
