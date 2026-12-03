import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TalleresApi } from './talleres-api';

describe('TalleresApi', () => {
  let api: TalleresApi;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(TalleresApi);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('lista los talleres', () => {
    let nombres: string[] = [];
    api.listar().subscribe((t) => (nombres = t.map((x) => x.nombre)));

    const req = backend.expectOne('/talleres');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, nombre: 'Taller Centro', activo: true }]);

    expect(nombres).toEqual(['Taller Centro']);
  });

  it('crea un taller con su dueño', () => {
    const datos = {
      nombre: 'Taller Centro',
      admin: { nombre: 'Ana', apellido: 'Pérez', email: 'ana@taller.com', password: 'secreta123' },
    };
    api.crear(datos).subscribe();

    const req = backend.expectOne('/talleres');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(datos);
    req.flush({ id: 2, nombre: 'Taller Centro', activo: true });
  });
});
