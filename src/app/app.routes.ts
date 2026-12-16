import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'preview',
    loadComponent: () => import('./preview/preview.page').then((m) => m.PreviewPage),
  },
  {
    path: 'form',
    loadComponent: () => import('./form/form.page').then((m) => m.FormPage),
  },
  {
    path: 'listado',
    loadComponent: () => import('./listado/listado.page').then((m) => m.ListadoPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
