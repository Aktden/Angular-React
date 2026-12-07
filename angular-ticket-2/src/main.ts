import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';

import { AboutPageComponent } from './app/about-page.component';
import { AppComponent } from './app/app.component';
import { TasksPageComponent } from './app/tasks-page.component';

const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TasksPageComponent, title: 'Мои задачи' },
  { path: 'about', component: AboutPageComponent, title: 'О приложении · Мои задачи' },
  { path: '**', redirectTo: 'tasks' },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)],
}).catch((error: unknown) => console.error(error));
