import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="task-form" (ngSubmit)="submit()">
      <label for="task-title">Новая задача</label>
      <div class="form-row">
        <input
          id="task-title"
          name="title"
          type="text"
          placeholder="Что нужно сделать?"
          autocomplete="off"
          [(ngModel)]="title"
          (ngModelChange)="hasError = false"
          [attr.aria-invalid]="hasError ? 'true' : null"
          [attr.aria-describedby]="hasError ? 'task-title-error' : null"
        />
        <button class="button primary" type="submit">Добавить</button>
      </div>
      @if (hasError) {
        <p id="task-title-error" class="form-error" role="alert">Введите название задачи.</p>
      }
    </form>
  `,
})
export class TaskFormComponent {
  readonly added = output<string>();
  protected title = '';
  protected hasError = false;

  protected submit(): void {
    const title = this.title.trim();
    if (!title) {
      this.hasError = true;
      return;
    }

    this.added.emit(title);
    this.title = '';
  }
}
