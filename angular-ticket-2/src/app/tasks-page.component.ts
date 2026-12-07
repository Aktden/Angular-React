import { Component, inject } from '@angular/core';

import { TaskFormComponent } from './task-form.component';
import { TaskListComponent } from './task-list.component';
import { TaskStore } from './task-store.service';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent],
  template: `
    <section class="panel" aria-labelledby="tasks-title">
      <h1 id="tasks-title">Задачи</h1>
      <p class="task-counts" aria-live="polite" aria-atomic="true">
        <span>Всего: <strong>{{ store.tasks().length }}</strong></span>
        <span>Выполнено: <strong>{{ store.completedCount() }}</strong></span>
      </p>

      <app-task-form (added)="store.add($event)" />

      <app-task-list
        [tasks]="store.tasks()"
        (toggled)="store.toggle($event)"
        (removed)="store.remove($event)"
      />
    </section>
  `,
})
export class TasksPageComponent {
  protected readonly store = inject(TaskStore);
}
