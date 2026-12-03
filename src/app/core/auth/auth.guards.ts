import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService, Rol } from '../../features/auth/service/auth-service';

/**
 * Deja pasar solo si hay sesión. Al recargar la página el usuario todavía no está
 * en memoria: se lo pide al backend (GET /auth/me) antes de decidir.
 */
export const sesionGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const alLogin = router.createUrlTree(['/login']);

  if (auth.estaLogueado()) {
    return true;
  }

  return auth.cargarSesion().pipe(
    map((usuario) => (usuario ? true : alLogin)),
    catchError(() => of(alLogin)),
  );
};

/** Deja pasar solo a los roles indicados; al resto lo manda a su inicio. */
export function rolGuard(...roles: Rol[]): CanMatchFn {
  return () => {
    const rol = inject(AuthService).rol();
    return (rol !== null && roles.includes(rol)) || inject(Router).createUrlTree(['/']);
  };
}

/** Pantalla de inicio de cada rol. Los roles sin pantallas todavía vuelven al login. */
export function rutaDeInicio(rol: Rol | null): string {
  switch (rol) {
    case 'SUPER_ADMIN':
      return '/superadmin';
    case 'ADMIN':
      return '/admin';
    default:
      return '/login';
  }
}
