import { computed, Injectable, signal } from '@angular/core';

import { INITIAL_TASKS, Task } from './tasks.data';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly items = signal<readonly Task[]>(INITIAL_TASKS);
  private nextId = Math.max(0, ...INITIAL_TASKS.map((task) => task.id)) + 1;

  readonly tasks = this.items.asReadonly();
  readonly completedCount = computed(() => this.tasks().filter((task) => task.completed).length);

  add(title: string): void {
    const task = { id: this.nextId++, title, completed: false };
    this.items.update((items) => [...items, task]);
  }

  toggle(id: number): void {
    this.items.update((items) => items.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ));
  }

  remove(id: number): void {
    this.items.update((items) => items.filter((task) => task.id !== id));
  }
}
