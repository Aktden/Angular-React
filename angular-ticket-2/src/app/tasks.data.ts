export interface Task {
  readonly id: number;
  readonly title: string;
  readonly completed: boolean;
}

export const INITIAL_TASKS: readonly Task[] = [
  { id: 1, title: 'Подготовить ответы к экзамену', completed: false },
  { id: 2, title: 'Проверить запуск проектов', completed: false },
  { id: 3, title: 'Составить план подготовки', completed: true },
];
