import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { AdminGuard } from './auth/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'admin',
    canActivate: [AuthGuard, AdminGuard],
    loadComponent: () => import('./app-shell/app-shell.component').then(m => m.AppShellComponent),
    children: [
      {
        path: 'campaigns',
        loadComponent: () => import('./admin/admin-page/admin-page.component').then(m => m.AdminPageComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./admin/admin-page/admin-page.component').then(m => m.AdminPageComponent)
      }
    ]
  },
  {
    path: 'app',
    canActivate: [AuthGuard],
    loadComponent: () => import('./app-shell/app-shell.component').then(m => m.AppShellComponent),
    children: [
      {
        path: '',
        redirectTo: 'log-learning',
        pathMatch: 'full'
      },
      {
        path: 'log-learning',
        loadComponent: () => import('./learnings/log-learning/log-learning.component').then(m => m.LogLearningComponent)
      },
      {
        path: 'aar-themes',
        loadComponent: () => import('./learnings/aar-themes/aar-themes.component').then(m => m.AarThemesComponent)
      },
      {
        path: 'common-themes',
        loadComponent: () => import('./learnings/common-themes/common-themes.component').then(m => m.CommonThemesComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
