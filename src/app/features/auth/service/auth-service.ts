import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { catchError, finalize, map, Observable, of, tap, throwError } from 'rxjs';

export type Rol = 'SUPER_ADMIN' | 'ADMIN' | 'EMPLEADO' | 'PRODUCTOR';

/** Respuesta de POST /auth/login y GET /auth/me (UsuarioLogueadoResponse en el backend). */
export interface UsuarioLogueado {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  rol: Rol;
  tallerId: number | null;
  tallerNombre: string | null;
  productorId: number | null;
}

/**
 * Sesión del usuario.
 * El JWT viaja en una cookie httpOnly que maneja el navegador: acá solo guardamos
 * los datos del usuario logueado. No hace falta poner la URL del backend:
 * la agrega apiUrlInterceptor.
 */
@Service()
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly _usuario = signal<UsuarioLogueado | null>(null);

  /** Usuario logueado, o null si no hay sesión. */
  readonly usuario = this._usuario.asReadonly();
  readonly estaLogueado = computed(() => this._usuario() !== null);
  readonly rol = computed(() => this._usuario()?.rol ?? null);

  /**
   * Inicia sesión. Si sale bien, el backend deja la cookie y guardamos el usuario.
   * Si falla, el error trae el mensaje del backend: usar `mensajeDeError(err)`.
   */
  login(email: string, password: string): Observable<UsuarioLogueado> {
    return this.http
      .post<UsuarioLogueado>('/auth/login', { email: email.trim(), password })
      .pipe(tap((usuario) => this._usuario.set(usuario)));
  }

  /** Cierra la sesión. El usuario se limpia aunque el backend no responda. */
  logout(): Observable<void> {
    return this.http.post<void>('/auth/logout', null).pipe(
      catchError(() => of(undefined)),
      finalize(() => this._usuario.set(null)),
      map(() => undefined),
    );
  }

  /**
   * Pregunta al backend si hay sesión (por ejemplo, al recargar la página).
   * Devuelve el usuario, o null si no hay sesión o la cookie venció.
   */
  cargarSesion(): Observable<UsuarioLogueado | null> {
    return this.http.get<UsuarioLogueado>('/auth/me').pipe(
      tap((usuario) => this._usuario.set(usuario)),
      catchError((err: unknown) => {
        if (err instanceof HttpErrorResponse && err.status === 401) {
          this._usuario.set(null);
          return of(null);
        }
        return throwError(() => err);
      }),
    );
  }

  /** Texto para mostrarle al usuario cuando falla el login. */
  mensajeDeError(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return 'No pudimos conectarnos con el servidor. Revisá tu conexión.';
      }
      const mensaje = (err.error as { message?: unknown } | null)?.message;
      if (typeof mensaje === 'string' && mensaje.trim() !== '') {
        return mensaje;
      }
    }
    return 'No pudimos iniciar sesión. Probá de nuevo.';
  }
}
