import { Component, computed, input } from '@angular/core';

export type FormatoPatente = 'VIEJA' | 'MERCOSUR' | 'INVALIDA';

const PATENTE_VIEJA = /^[A-Z]{3}\d{3}$/;
const PATENTE_MERCOSUR = /^[A-Z]{2}\d{3}[A-Z]{2}$/;

/** Mayúsculas, sin espacios ni guiones. */
export function normalizarPatente(valor: string | null | undefined): string {
  return (valor ?? '').toUpperCase().replace(/[\s-]/g, '');
}

export function formatoPatente(normalizada: string): FormatoPatente {
  if (PATENTE_VIEJA.test(normalizada)) return 'VIEJA';
  if (PATENTE_MERCOSUR.test(normalizada)) return 'MERCOSUR';
  return 'INVALIDA';
}

/**
 * Muestra una patente argentina con el aspecto de la chapa real.
 * - `ABC123`  → modelo 1995 (fondo negro, letras blancas).
 * - `AB123CD` → modelo Mercosur (fondo blanco, franja azul).
 * El tamaño escala con el `font-size` del contenedor o con el input `tamano`.
 */
@Component({
  selector: 'app-card-patente',
  imports: [],
  templateUrl: './card-patente.html',
  styleUrl: './card-patente.css',
  host: {
    '[class]': '"tamano-" + size()',
    '[attr.aria-label]': '"Patente " + (texto() || "sin datos")',
    role: 'img',
  },
})
export class CardPatente {
  readonly patente = input<string | null | undefined>('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  readonly normalizada = computed(() => normalizarPatente(this.patente()));
  readonly formato = computed(() => formatoPatente(this.normalizada()));

  /** Texto tal como se lee en la chapa. */
  readonly texto = computed(() => {
    const p = this.normalizada();
    switch (this.formato()) {
      case 'VIEJA':
        return `${p.slice(0, 3)} ${p.slice(3)}`;
      case 'MERCOSUR':
        return `${p.slice(0, 2)} ${p.slice(2, 5)} ${p.slice(5)}`;
      default:
        return p;
    }
  });
}
