import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'cats',
    loadComponent: () =>
      import('./cats/cats.component').then(m => m.CatsComponent),
  },
  {
    path: 'cats/:id/adopt',
    loadComponent: () =>
      import('./cats/cat-adoption/cat-adoption.component')
        .then(m => m.CatAdoptionComponent),
  },
  {
    path: 'admin/cats',
    loadComponent: () =>
      import('./admin/admin-cats/admin-cats')
        .then(m => m.AdminCatsComponent),
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./auth/register/register.component').then(m => m.RegisterComponent),
  },
  {
    path: 'donar',
    loadComponent: () =>
      import('./donacion/donacion.component').then(m => m.DonacionComponent),
  },
];
