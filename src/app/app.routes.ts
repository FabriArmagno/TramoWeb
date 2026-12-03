import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { rolGuard, rutaDeInicio, sesionGuard } from './core/auth/auth.guards';
import { AuthService } from './features/auth/service/auth-service';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Ingresar · Tramo',
    loadComponent: () =>
      import('./features/auth/login-component/login-component').then((m) => m.LoginComponent),
  },
  {
    // Pantallas con sesión: van dentro del Layout (header + pantalla)
    path: '',
    canMatch: [sesionGuard],
    loadComponent: () => import('./core/layout/layout').then((m) => m.Layout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: () => rutaDeInicio(inject(AuthService).rol()),
      },
      {
        // Panel del SUPER_ADMIN (los desarrolladores)
        path: 'superadmin',
        canMatch: [rolGuard('SUPER_ADMIN')],
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'talleres' },
          {
            path: 'talleres',
            title: 'Talleres · Tramo',
            loadComponent: () =>
              import('./features/talleres/talleres-list/talleres-list').then((m) => m.TalleresList),
          },
          {
            path: 'talleres/nuevo',
            title: 'Nuevo taller · Tramo',
            loadComponent: () =>
              import('./features/talleres/nuevo-taller/nuevo-taller').then((m) => m.NuevoTaller),
          },
        ],
      },
      {
        path: 'admin',
        canMatch: [rolGuard('ADMIN')],
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'home' },
          {
            path: 'home',
            title: 'Tramo',
            loadComponent: () =>
              import('./features/admin/admin-component/admin-component').then(
                (m) => m.AdminComponent,
              ),
          },
        ],
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
