import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PartialMatchRouteSnapshot, Route, Router, UrlSegment, UrlTree } from '@angular/router';
import { firstValueFrom, isObservable, Observable } from 'rxjs';
import { AuthService, UsuarioLogueado } from '../../features/auth/service/auth-service';
import { rolGuard, rutaDeInicio, sesionGuard } from './auth.guards';

const SUPER: UsuarioLogueado = {
  id: 1,
  nombre: 'Fabri',
  apellido: 'A',
  email: 'dev@tramo.com',
  rol: 'SUPER_ADMIN',
  tallerId: null,
  tallerNombre: null,
  productorId: null,
};

type Resultado = boolean | UrlTree;
const correr = (guard: typeof sesionGuard) =>
  TestBed.runInInjectionContext(() => guard({} as Route, [] as UrlSegment[], {} as PartialMatchRouteSnapshot)) as
    | Resultado
    | Observable<Resultado>;

describe('auth guards', () => {
  let backend: HttpTestingController;
  let auth: AuthService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    backend = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  afterEach(() => backend.verify());

  const loguear = (usuario: UsuarioLogueado) => {
    auth.login(usuario.email, 'x').subscribe();
    backend.expectOne('/auth/login').flush(usuario);
  };

  it('sesionGuard pide la sesión al backend y deja pasar si hay usuario', async () => {
    const resultado = correr(sesionGuard);
    expect(isObservable(resultado)).toBe(true);
    const promesa = firstValueFrom(resultado as Observable<Resultado>);
    backend.expectOne('/auth/me').flush(SUPER);
    expect(await promesa).toBe(true);
  });

  it('sesionGuard manda al login si no hay sesión', async () => {
    const promesa = firstValueFrom(correr(sesionGuard) as Observable<Resultado>);
    backend.expectOne('/auth/me').flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(router.serializeUrl((await promesa) as UrlTree)).toBe('/login');
  });

  it('rolGuard deja pasar al rol indicado', () => {
    loguear(SUPER);
    expect(correr(rolGuard('SUPER_ADMIN'))).toBe(true);
  });

  it('rolGuard frena a otro rol', () => {
    loguear({ ...SUPER, rol: 'ADMIN', tallerId: 3 });
    const resultado = correr(rolGuard('SUPER_ADMIN')) as UrlTree;
    expect(router.serializeUrl(resultado)).toBe('/');
  });

  it('rutaDeInicio lleva a cada rol a su panel', () => {
    expect(rutaDeInicio('SUPER_ADMIN')).toBe('/superadmin');
    expect(rutaDeInicio('ADMIN')).toBe('/admin');
    expect(rutaDeInicio(null)).toBe('/login');
  });
});
