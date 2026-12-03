import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { apiUrlInterceptor } from './api-url.interceptor';

describe('apiUrlInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiUrlInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('antepone la URL de la API a una ruta con barra inicial', () => {
    http.get('/productores').subscribe();
    backend.expectOne(`${environment.apiUrl}/productores`).flush([]);
  });

  it('antepone la URL de la API a una ruta sin barra inicial', () => {
    http.get('auth/me').subscribe();
    backend.expectOne(`${environment.apiUrl}/auth/me`).flush({});
  });

  it('deja pasar las URLs absolutas sin cambios', () => {
    http.get('https://ejemplo.com/datos').subscribe();
    backend.expectOne('https://ejemplo.com/datos').flush({});
  });
});
