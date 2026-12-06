import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./home/home.page').then((m) => m.HomePage) },
  { path: 'add', loadComponent: () => import('./add/add.page').then((m) => m.AddPage) },
  { path: 'place/:id', loadComponent: () => import('./place/place.page').then((m) => m.PlacePage) },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'add',
    loadComponent: () => import('./add/add.page').then((m) => m.AddPage),
  },
  {
    path: 'place',
    loadComponent: () => import('./place/place.page').then((m) => m.PlacePage),
  },
];
