import { Component, computed, input } from '@angular/core';
import { CardPatente } from '../../../shared/components/card-patente/card-patente';

export type EstadoSiniestro =
  | 'AVISO_RECIBIDO'
  | 'INSPECCIONADO'
  | 'ESPERANDO_ORDEN'
  | 'ORDEN_RECIBIDA'
  | 'ESPERANDO_REPUESTOS'
  | 'TURNO_ASIGNADO'
  | 'EN_REPARACION'
  | 'LISTO_PARA_RETIRAR'
  | 'ENTREGADO'
  | 'CANCELADO'
  | 'PERDIDA_TOTAL';

type Tono = 'neutral' | 'brand' | 'warning' | 'danger' | 'success';
type Icono = 'punto' | 'reloj' | 'llave' | 'check' | 'bandera' | 'alerta';

/** paso = índice de la etapa en curso (6 = todas completas, -1 = fuera del flujo). */
const ESTADOS: Record<EstadoSiniestro, { texto: string; tono: Tono; icono: Icono; paso: number }> = {
  AVISO_RECIBIDO: { texto: 'Aviso recibido', tono: 'neutral', icono: 'punto', paso: 1 },
  INSPECCIONADO: { texto: 'Inspeccionado', tono: 'brand', icono: 'punto', paso: 2 },
  ESPERANDO_ORDEN: { texto: 'Esperando orden', tono: 'warning', icono: 'reloj', paso: 2 },
  ORDEN_RECIBIDA: { texto: 'Orden recibida', tono: 'brand', icono: 'punto', paso: 3 },
  ESPERANDO_REPUESTOS: { texto: 'Esperando repuestos', tono: 'warning', icono: 'reloj', paso: 3 },
  TURNO_ASIGNADO: { texto: 'Turno asignado', tono: 'brand', icono: 'punto', paso: 4 },
  EN_REPARACION: { texto: 'En reparación', tono: 'brand', icono: 'llave', paso: 4 },
  LISTO_PARA_RETIRAR: { texto: 'Listo para retirar', tono: 'success', icono: 'check', paso: 5 },
  ENTREGADO: { texto: 'Entregado', tono: 'success', icono: 'bandera', paso: 6 },
  CANCELADO: { texto: 'Cancelado', tono: 'danger', icono: 'alerta', paso: -1 },
  PERDIDA_TOTAL: { texto: 'Pérdida total', tono: 'danger', icono: 'alerta', paso: -1 },
};

const ETAPAS = ['Aviso', 'Inspección', 'Orden', 'Repuestos', 'Reparación', 'Entrega'];

@Component({
  imports: [CardPatente],
  selector: 'app-card-siniestro',
  styleUrl: './card-siniestro.css',
  templateUrl: './card-siniestro.html',
})
export class CardSiniestro {
  readonly numero = input('SIN-2026-004817');
  readonly vehiculo = input('Volkswagen Gol Trend 2019');
  readonly patente = input('AE482KL');
  readonly estado = input<EstadoSiniestro>('ESPERANDO_REPUESTOS');
  readonly ultimaNovedad = input('Llegó el paragolpes');
  readonly hace = input('hace 2 h');

  readonly info = computed(() => ESTADOS[this.estado()]);

  readonly etapas = computed(() => {
    const actual = this.info().paso;
    return ETAPAS.map((titulo, i) => ({
      titulo,
      estado: i < actual ? 'done' : i === actual ? 'current' : 'pending',
    }));
  });
}
