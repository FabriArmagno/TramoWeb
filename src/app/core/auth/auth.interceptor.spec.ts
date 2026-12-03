import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { apiUrlInterceptor } from '../http/api-url.interceptor';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiUrlInterceptor, authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('manda la cookie de sesión a la API propia', () => {
    http.get('/auth/me').subscribe();
    const req = backend.expectOne(`${environment.apiUrl}/auth/me`);
    expect(req.request.withCredentials).toBe(true);
    req.flush({});
  });

  it('no manda credenciales a otros dominios', () => {
    http.get('https://ejemplo.com/datos').subscribe();
    const req = backend.expectOne('https://ejemplo.com/datos');
    expect(req.request.withCredentials).toBe(false);
    req.flush({});
  });
});
