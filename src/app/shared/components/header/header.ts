import { DOCUMENT } from '@angular/common';
import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../features/auth/service/auth-service';
import { itemsConRuta, MENU_POR_ROL, ROL_EN_PALABRAS } from './header-menu';

/** Iniciales para el avatar: primera letra del nombre y primera del apellido. */
export function iniciales(nombre: string, apellido: string): string {
  const primera = (texto: string) => Array.from(texto.trim())[0] ?? '';
  return (primera(nombre) + primera(apellido)).toLocaleUpperCase('es-AR');
}

/**
 * Barra superior de las pantallas con sesión: marca, navegación según el rol
 * y menú de cuenta. Lee todo de AuthService.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: {
    '(document:keydown.escape)': 'alApretarEscape()',
    '(document:click)': 'alHacerClic($event)',
  },
})
export class Header {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  private readonly cuenta = viewChild<ElementRef<HTMLElement>>('cuenta');
  private readonly botonCuenta = viewChild<ElementRef<HTMLButtonElement>>('botonCuenta');

  protected readonly usuario = this.auth.usuario;
  protected readonly menuAbierto = signal(false);
  protected readonly saliendo = signal(false);

  /** Ítems del rol cuya ruta ya existe en app.routes.ts. */
  protected readonly items = computed(() => {
    const rol = this.usuario()?.rol;
    return rol ? itemsConRuta(MENU_POR_ROL[rol], this.router.config) : [];
  });

  protected readonly esSuperAdmin = computed(() => this.usuario()?.rol === 'SUPER_ADMIN');

  protected readonly nombreCompleto = computed(() => {
    const u = this.usuario();
    return u ? `${u.nombre} ${u.apellido}` : '';
  });

  protected readonly inicialesAvatar = computed(() => {
    const u = this.usuario();
    return u ? iniciales(u.nombre, u.apellido) : '';
  });

  protected readonly rolEnPalabras = computed(() => {
    const rol = this.usuario()?.rol;
    return rol ? ROL_EN_PALABRAS[rol] : '';
  });

  constructor() {
    // Al navegar se cierra el menú de cuenta
    this.router.events
      .pipe(
        filter((evento) => evento instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.cerrarMenu());
  }

  protected alternarMenu(): void {
    if (this.menuAbierto()) {
      this.cerrarMenu(true);
    } else {
      this.menuAbierto.set(true);
    }
  }

  protected cerrarSesion(): void {
    this.saliendo.set(true);
    this.auth.logout().subscribe(() => {
      this.saliendo.set(false);
      this.menuAbierto.set(false);
      this.router.navigate(['/login']);
    });
  }

  protected alApretarEscape(): void {
    this.cerrarMenu(true);
  }

  protected alHacerClic(evento: MouseEvent): void {
    const objetivo = evento.target as Node | null;
    if (objetivo && this.cuenta()?.nativeElement.contains(objetivo)) {
      return;
    }
    this.cerrarMenu();
  }

  /**
   * Cierra el panel. El foco vuelve al botón de cuenta, salvo que el usuario
   * lo haya llevado a otro control (por ejemplo, con un clic en un link).
   */
  private cerrarMenu(devolverFoco = this.focoQuedoSuelto()): void {
    if (!this.menuAbierto()) {
      return;
    }
    this.menuAbierto.set(false);
    if (devolverFoco) {
      this.botonCuenta()?.nativeElement.focus();
    }
  }

  /** El foco está en ningún lado o dentro del panel que se va a ocultar. */
  private focoQuedoSuelto(): boolean {
    const activo = this.document.activeElement;
    return (
      !activo || activo === this.document.body || !!this.cuenta()?.nativeElement.contains(activo)
    );
  }
}
