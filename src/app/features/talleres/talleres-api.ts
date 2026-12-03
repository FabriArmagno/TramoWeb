import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { NuevoTaller, Taller } from './taller';

/** Endpoints de talleres. Solo los usa el SUPER_ADMIN. */
@Service()
export class TalleresApi {
  private readonly http = inject(HttpClient);

  /** Todos los talleres, ordenados por nombre. */
  listar(): Observable<Taller[]> {
    return this.http.get<Taller[]>('/talleres');
  }

  /** Crea el taller y la cuenta de su dueño (ADMIN). */
  crear(datos: NuevoTaller): Observable<Taller> {
    return this.http.post<Taller>('/talleres', datos);
  }
}
