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
    // Pantallas con sesión: van dentro del Shell (barra superior + contenido)
    path: '',
    canMatch: [sesionGuard],
    loadComponent: () => import('./core/layout/shell/shell').then((m) => m.Shell),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: () => rutaDeInicio(inject(AuthService).rol()),
      },
      {
        path: 'talleres',
        canMatch: [rolGuard('SUPER_ADMIN')],
        children: [
          {
            path: '',
            title: 'Talleres · Tramo',
            loadComponent: () =>
              import('./features/talleres/talleres-list/talleres-list').then((m) => m.TalleresList),
          },
          {
            path: 'nuevo',
            title: 'Nuevo taller · Tramo',
            loadComponent: () =>
              import('./features/talleres/nuevo-taller/nuevo-taller').then((m) => m.NuevoTaller),
          },
        ],
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
