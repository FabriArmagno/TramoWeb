import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import {
  LucideBuilding,
  LucideCheck,
  LucideCircleAlert,
  LucideCirclePause,
  LucideCircleCheck,
  LucidePlus,
} from '@lucide/angular';
import { TalleresApi } from '../talleres-api';

@Component({
  selector: 'app-talleres-list',
  imports: [
    RouterLink,
    LucideBuilding,
    LucideCheck,
    LucideCircleAlert,
    LucideCirclePause,
    LucideCircleCheck,
    LucidePlus,
  ],
  templateUrl: './talleres-list.html',
  styleUrl: './talleres-list.css',
})
export class TalleresList {
  private readonly api = inject(TalleresApi);

  protected readonly talleres = rxResource({ stream: () => this.api.listar() });

  protected readonly resumen = computed(() => {
    const lista = this.talleres.value() ?? [];
    const activos = lista.filter((t) => t.activo).length;
    const total = lista.length === 1 ? '1 taller' : `${lista.length} talleres`;
    return `${total} · ${activos === 1 ? '1 activo' : `${activos} activos`}`;
  });

  /** Nombre del taller recién creado (llega desde el formulario de alta). */
  protected readonly recienCreado = signal<string | null>(
    (inject(Router).currentNavigation()?.extras.state?.['creado'] as string | undefined) ?? null,
  );
}
