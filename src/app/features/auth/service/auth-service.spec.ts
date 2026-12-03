import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService, UsuarioLogueado } from './auth-service';

const USUARIO: UsuarioLogueado = {
  id: 1,
  nombre: 'Ana',
  apellido: 'Pérez',
  email: 'ana@taller.com',
  rol: 'ADMIN',
  tallerId: 10,
  tallerNombre: 'Taller Centro',
  productorId: null,
};

describe('AuthService', () => {
  let service: AuthService;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('arranca sin sesión', () => {
    expect(service.usuario()).toBeNull();
    expect(service.estaLogueado()).toBe(false);
  });

  it('login guarda el usuario que devuelve el backend', () => {
    service.login(' ana@taller.com ', 'secreta123').subscribe();

    const req = backend.expectOne('/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'ana@taller.com', password: 'secreta123' });
    req.flush(USUARIO);

    expect(service.usuario()).toEqual(USUARIO);
    expect(service.rol()).toBe('ADMIN');
  });

  it('login fallido no deja sesión y expone el mensaje del backend', () => {
    let error: unknown;
    service.login('ana@taller.com', 'mal').subscribe({ error: (e) => (error = e) });

    backend
      .expectOne('/auth/login')
      .flush({ message: 'Email o contraseña incorrectos' }, { status: 401, statusText: 'Unauthorized' });

    expect(service.estaLogueado()).toBe(false);
    expect(service.mensajeDeError(error)).toBe('Email o contraseña incorrectos');
  });

  it('logout limpia el usuario', () => {
    service.login('ana@taller.com', 'secreta123').subscribe();
    backend.expectOne('/auth/login').flush(USUARIO);

    service.logout().subscribe();
    backend.expectOne('/auth/logout').flush(null, { status: 204, statusText: 'No Content' });

    expect(service.usuario()).toBeNull();
  });

  it('cargarSesion devuelve null si la cookie no es válida', () => {
    let resultado: UsuarioLogueado | null | undefined;
    service.cargarSesion().subscribe((u) => (resultado = u));

    backend.expectOne('/auth/me').flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(resultado).toBeNull();
    expect(service.estaLogueado()).toBe(false);
  });

  it('mensajeDeError avisa cuando no hay conexión', () => {
    const sinConexion = new HttpErrorResponse({ status: 0 });
    expect(service.mensajeDeError(sinConexion)).toContain('No pudimos conectarnos');
  });
});
